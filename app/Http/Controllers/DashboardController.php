<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        return Inertia::render('Dashboard', [
            'stats' => [
                'myProjects' => $user->projects()->count(),

                'assignedTasks' => $user->assignedTasks()->count(),

                'openTasks' => $user->assignedTasks()
                    ->whereIn('status', ['todo', 'in_progress'])
                    ->count(),
            ],
        ]);
    }
}
