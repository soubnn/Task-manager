<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\Tag;
use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_cannot_access_protected_api_routes(): void
    {
        $this->getJson('/api/projects')->assertUnauthorized();
        $this->getJson('/api/my-tasks')->assertUnauthorized();
        $this->getJson('/api/tags')->assertUnauthorized();
        $this->getJson('/api/dashboard')->assertUnauthorized();
    }

    public function test_user_can_register_login_fetch_profile_and_logout_via_api(): void
    {
        $registerResponse = $this->postJson('/api/register', [
            'name' => 'API User',
            'email' => 'api@example.com',
            'phone' => '0501234567',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $registerResponse
            ->assertCreated()
            ->assertJsonStructure([
                'user' => ['id', 'name', 'email', 'phone'],
                'token',
            ]);

        $this->postJson('/api/login', [
            'email' => 'api@example.com',
            'password' => 'wrong-password',
        ])->assertStatus(422);

        $loginResponse = $this->postJson('/api/login', [
            'email' => 'api@example.com',
            'password' => 'password123',
        ]);

        $loginResponse->assertOk()->assertJsonStructure(['user', 'token']);
        $token = $loginResponse->json('token');

        $this->withToken($token)
            ->getJson('/api/user')
            ->assertOk()
            ->assertJsonPath('data.email', 'api@example.com');

        $this->withToken($token)
            ->postJson('/api/logout')
            ->assertOk();

        $this->assertDatabaseCount('personal_access_tokens', 1);
    }

    public function test_project_api_crud_and_authorization(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();

        Sanctum::actingAs($owner);

        $createResponse = $this->postJson('/api/projects', [
            'name' => 'API Project',
            'description' => 'Built with Sanctum',
            'deadline' => now()->addMonth()->toDateString(),
        ]);

        $createResponse
            ->assertCreated()
            ->assertJsonPath('data.name', 'API Project');

        $projectId = $createResponse->json('data.id');

        $this->getJson('/api/projects')
            ->assertOk()
            ->assertJsonCount(1, 'data');

        $this->putJson("/api/projects/{$projectId}", [
            'name' => 'API Project Updated',
            'description' => 'Updated',
            'deadline' => now()->addMonth()->toDateString(),
        ])
            ->assertOk()
            ->assertJsonPath('data.name', 'API Project Updated');

        Sanctum::actingAs($other);

        $this->getJson("/api/projects/{$projectId}")->assertForbidden();
        $this->putJson("/api/projects/{$projectId}", [
            'name' => 'Hijack',
        ])->assertForbidden();
        $this->deleteJson("/api/projects/{$projectId}")->assertForbidden();

        Sanctum::actingAs($owner);

        $this->deleteJson("/api/projects/{$projectId}")->assertNoContent();
        $this->assertDatabaseMissing('projects', ['id' => $projectId]);
    }

    public function test_task_api_crud_filtering_and_status_updates(): void
    {
        $owner = User::factory()->create();
        $assignee = User::factory()->create();
        $other = User::factory()->create();
        $project = Project::factory()->create(['user_id' => $owner->id]);
        $tag = Tag::create(['name' => 'Backend']);

        Sanctum::actingAs($other);
        $this->postJson("/api/projects/{$project->id}/tasks", [
            'title' => 'Blocked task',
            'status' => 'todo',
            'priority' => 'low',
        ])->assertForbidden();

        Sanctum::actingAs($owner);
        $taskResponse = $this->postJson("/api/projects/{$project->id}/tasks", [
            'title' => 'Implement REST API',
            'description' => 'Add endpoints',
            'status' => 'todo',
            'priority' => 'high',
            'assigned_to' => $assignee->id,
            'due_date' => now()->addWeek()->toDateString(),
            'tags' => [$tag->id],
        ]);

        $taskResponse
            ->assertCreated()
            ->assertJsonPath('data.title', 'Implement REST API')
            ->assertJsonPath('data.tags.0.id', $tag->id);

        $taskId = $taskResponse->json('data.id');

        Sanctum::actingAs($assignee);

        $this->getJson('/api/my-tasks?status=todo&priority=high&search=REST')
            ->assertOk()
            ->assertJsonCount(1, 'data');

        $this->patchJson("/api/tasks/{$taskId}/status", [
            'status' => 'in_progress',
        ])
            ->assertOk()
            ->assertJsonPath('data.status', 'in_progress');

        $this->putJson("/api/tasks/{$taskId}", [
            'title' => 'Cannot edit',
            'status' => 'done',
            'priority' => 'low',
        ])->assertForbidden();

        Sanctum::actingAs($owner);
        $this->deleteJson("/api/tasks/{$taskId}")->assertNoContent();
        $this->assertSoftDeleted('tasks', ['id' => $taskId]);
    }

    public function test_tag_and_dashboard_api_endpoints(): void
    {
        $user = User::factory()->create();
        $project = Project::factory()->create(['user_id' => $user->id]);
        $project->tasks()->create([
            'assigned_to' => $user->id,
            'title' => 'Open task',
            'status' => 'in_progress',
            'priority' => 'medium',
        ]);

        Sanctum::actingAs($user);

        $this->getJson('/api/dashboard')
            ->assertOk()
            ->assertJsonPath('stats.my_projects', 1)
            ->assertJsonPath('stats.assigned_tasks', 1)
            ->assertJsonPath('stats.open_tasks', 1);

        $tagResponse = $this->postJson('/api/tags', ['name' => 'API'])
            ->assertCreated()
            ->assertJsonPath('data.name', 'API');

        $tagId = $tagResponse->json('data.id');

        $this->getJson('/api/tags')->assertOk()->assertJsonCount(1, 'data');
        $this->putJson("/api/tags/{$tagId}", ['name' => 'REST API'])
            ->assertOk()
            ->assertJsonPath('data.name', 'REST API');
        $this->deleteJson("/api/tags/{$tagId}")->assertNoContent();
    }
}
