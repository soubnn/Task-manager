<?php

namespace Database\Factories;

use App\Models\Project;
use App\Models\User;
use App\Models\Task;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Task>
 */
class TaskFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'project_id' => Project::factory(),
            'assigned_to' => User::factory(),

            'title' => fake()->sentence(4),
            'description' => fake()->optional()->paragraph(),

            'status' => fake()->randomElement(['todo','in_progress','done']),

            'priority' => fake()->randomElement(['low','medium','high']),

            'due_date' => fake()->optional()->date(),
        ];
    }
}
