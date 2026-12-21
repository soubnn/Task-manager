<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'stats' => [
                'my_projects' => $user->projects()->count(),
                'assigned_tasks' => $user->assignedTasks()->count(),
                'open_tasks' => $user->assignedTasks()
                    ->whereIn('status', ['todo', 'in_progress'])
                    ->count(),
            ],
        ]);
    }
}
