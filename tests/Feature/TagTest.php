<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Tag;
use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TagTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_create_tag(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->post('/tags', [
                'name' => 'Urgent',
            ])
            ->assertRedirect('/tags');

        $this->assertDatabaseHas('tags', [
            'name' => 'Urgent',
        ]);
    }

    public function test_user_can_delete_tag_without_deleting_tasks(): void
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

        $tag = Tag::create(['name' => 'Urgent']);

        $task->tags()->attach($tag);

        $this->actingAs($user)
            ->delete("/tags/{$tag->id}")
            ->assertRedirect('/tags');

        $this->assertDatabaseMissing('tags', [
            'id' => $tag->id,
        ]);

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
        ]);

        $this->assertDatabaseMissing('tag_task', [
            'task_id' => $task->id,
            'tag_id' => $tag->id,
        ]);
    }

    public function test_user_can_update_tag(): void
    {
        $user = User::factory()->create();
        $tag = Tag::create(['name' => 'Bug']);

        $this->actingAs($user)
            ->put("/tags/{$tag->id}", [
                'name' => 'Backend Bug',
            ])
            ->assertRedirect('/tags');

        $this->assertDatabaseHas('tags', [
            'id' => $tag->id,
            'name' => 'Backend Bug',
        ]);
    }
}
