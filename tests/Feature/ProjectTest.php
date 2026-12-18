<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProjectTest extends TestCase
{
    use RefreshDatabase;

    public function test_owner_can_create_project(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->post('/projects', [
                'name' => 'Website Development',
                'description' => 'New website project',
                'deadline' => now()->addMonth()->toDateString(),
            ])
            ->assertRedirect('/projects');

        $this->assertDatabaseHas('projects', [
            'user_id' => $user->id,
            'name' => 'Website Development',
        ]);
    }

    public function test_owner_can_edit_project(): void
    {
        $user = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $user->id,
        ]);

        $this->actingAs($user)
            ->put("/projects/{$project->id}", [
                'name' => 'Updated Project',
                'description' => 'Updated description',
                'deadline' => now()->addMonth()->toDateString(),
            ])
            ->assertRedirect('/projects');

        $this->assertDatabaseHas('projects', [
            'id' => $project->id,
            'name' => 'Updated Project',
        ]);
    }

    public function test_other_user_cannot_edit_project(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $owner->id,
        ]);

        $this->actingAs($other)
            ->put("/projects/{$project->id}", [
                'name' => 'Hacked Project',
                'description' => '',
                'deadline' => null,
            ])
            ->assertForbidden();
    }

    public function test_project_delete_cascades_to_tasks(): void
    {
        $user = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $user->id,
        ]);

        $task = $project->tasks()->create([
            'title' => 'Test task',
            'status' => 'todo',
            'priority' => 'medium',
        ]);

        $this->actingAs($user)
            ->delete("/projects/{$project->id}")
            ->assertRedirect('/projects');

        $this->assertDatabaseMissing('projects', [
            'id' => $project->id,
        ]);

        $this->assertDatabaseMissing('tasks', [
            'id' => $task->id,
        ]);
    }

    public function test_past_deadline_is_rejected(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->from('/projects/create')
            ->post('/projects', [
                'name' => 'Past Project',
                'description' => 'Test',
                'deadline' => now()->subDay()->toDateString(),
            ])
            ->assertSessionHasErrors('deadline');
    }

    public function test_other_user_cannot_view_or_delete_project(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $owner->id,
        ]);

        $this->actingAs($other)->get("/projects/{$project->id}")->assertForbidden();
        $this->actingAs($other)->delete("/projects/{$project->id}")->assertForbidden();
    }
}
