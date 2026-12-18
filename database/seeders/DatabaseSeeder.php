<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Project;
use App\Models\Task;
use App\Models\Tag;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $testUser = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'phone' => '0501234567',
        ]);

        $otherUsers = User::factory(2)->create();

        $users = collect([$testUser])->merge($otherUsers);

        $tags = Tag::factory(6)->create();

        $projects = collect();

        foreach (range(1, 5) as $i) {
            $projects->push(
                Project::factory()->create([
                    'user_id' => $users->random()->id,
                ])
            );
        }

        foreach ($projects as $project) {
            foreach (range(1, 6) as $i) {

                $task = Task::factory()->create([
                    'project_id' => $project->id,
                    'assigned_to' => $users->random()->id,
                ]);

                $randomTags = $tags->random(
                    rand(1, 3)
                );

                $task->tags()->sync(
                    $randomTags->modelKeys()
                );
            }
        }
    }
}
