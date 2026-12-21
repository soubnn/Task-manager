<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Project;
use App\Models\Tag;
use App\Models\Task;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskTest extends TestCase
{
    use RefreshDatabase;

    public function test_assignee_can_view_task(): void
    {
        $owner = User::factory()->create();
        $assignee = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $owner->id,
        ]);

        $task = $project->tasks()->create([
            'assigned_to' => $assignee->id,
            'title' => 'Assigned task',
            'status' => 'todo',
            'priority' => 'high',
        ]);

        $this->actingAs($assignee)
            ->get("/tasks/{$task->id}")
            ->assertOk();
    }

    public function test_assignee_can_change_task_status(): void
    {
        $owner = User::factory()->create();
        $assignee = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $owner->id,
        ]);

        $task = $project->tasks()->create([
            'assigned_to' => $assignee->id,
            'title' => 'Test task',
            'status' => 'todo',
            'priority' => 'medium',
        ]);

        $this->actingAs($assignee)
            ->patch("/tasks/{$task->id}/status", [
                'status' => 'done',
            ])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'status' => 'done',
        ]);
    }

    public function test_assignee_cannot_edit_task_details(): void
    {
        $owner = User::factory()->create();
        $assignee = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $owner->id,
        ]);

        $task = $project->tasks()->create([
            'assigned_to' => $assignee->id,
            'title' => 'Original title',
            'status' => 'todo',
            'priority' => 'medium',
        ]);

        $this->actingAs($assignee)
            ->put("/tasks/{$task->id}", [
                'title' => 'Changed title',
                'description' => '',
                'status' => 'done',
                'priority' => 'high',
                'assigned_to' => $assignee->id,
                'due_date' => null,
                'tags' => [],
            ])
            ->assertForbidden();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'title' => 'Original title',
            'status' => 'todo',
        ]);
    }

    public function test_other_user_cannot_view_task(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $owner->id,
        ]);

        $task = $project->tasks()->create([
            'title' => 'Private task',
            'status' => 'todo',
            'priority' => 'low',
        ]);

        $this->actingAs($other)
            ->get("/tasks/{$task->id}")
            ->assertForbidden();
    }

    public function test_deleting_user_unassigns_tasks(): void
    {
        $owner = User::factory()->create();
        $assignee = User::factory()->create();

        $project = Project::factory()->create([
            'user_id' => $owner->id,
        ]);

        $task = $project->tasks()->create([
            'assigned_to' => $assignee->id,
            'title' => 'Test task',
            'status' => 'todo',
            'priority' => 'medium',
        ]);

        $assignee->delete();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'assigned_to' => null,
        ]);
    }

    public function test_owner_can_create_task_and_sync_tags(): void
    {
        $owner = User::factory()->create();
        $assignee = User::factory()->create();
        $project = Project::factory()->create(['user_id' => $owner->id]);
        $tagA = Tag::create(['name' => 'Bug']);
        $tagB = Tag::create(['name' => 'Urgent']);

        $this->actingAs($owner)
            ->post("/projects/{$project->id}/tasks", [
                'title' => 'Fix login',
                'description' => 'Check validation',
                'status' => 'todo',
                'priority' => 'high',
                'assigned_to' => $assignee->id,
                'due_date' => now()->addWeek()->toDateString(),
                'tags' => [$tagA->id, $tagB->id],
            ])
            ->assertRedirect("/projects/{$project->id}");

        $task = Task::where('title', 'Fix login')->firstOrFail();
        $this->assertCount(2, $task->tags);

        $this->actingAs($owner)
            ->put("/tasks/{$task->id}", [
                'title' => 'Fix login updated',
                'description' => 'Updated',
                'status' => 'in_progress',
                'priority' => 'medium',
                'assigned_to' => $assignee->id,
                'due_date' => now()->addWeek()->toDateString(),
                'tags' => [$tagB->id],
            ])
            ->assertRedirect("/tasks/{$task->id}");

        $task->refresh();
        $this->assertEquals([$tagB->id], $task->tags->pluck('id')->all());
    }

    public function test_non_owner_cannot_create_task_for_project(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $project = Project::factory()->create(['user_id' => $owner->id]);

        $this->actingAs($other)
            ->get("/projects/{$project->id}/tasks/create")
            ->assertForbidden();

        $this->actingAs($other)
            ->post("/projects/{$project->id}/tasks", [
                'title' => 'Unauthorized task',
                'status' => 'todo',
                'priority' => 'medium',
            ])
            ->assertForbidden();

        $this->assertDatabaseMissing('tasks', [
            'project_id' => $project->id,
            'title' => 'Unauthorized task',
        ]);
    }
}
