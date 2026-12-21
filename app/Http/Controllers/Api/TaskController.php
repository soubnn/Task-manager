<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Requests\UpdateTaskStatusRequest;
use App\Http\Resources\TaskResource;
use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Gate;

class TaskController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = $request->user()->assignedTasks()->with(['project', 'tags']);

        return TaskResource::collection(
            $this->applyFilters($query, $request)
                ->latest()
                ->paginate(10)
                ->withQueryString()
        );
    }

    public function projectTasks(Request $request, Project $project): AnonymousResourceCollection
    {
        Gate::authorize('view', $project);

        $query = $project->tasks()->with(['assignee', 'tags']);

        return TaskResource::collection(
            $this->applyFilters($query, $request)
                ->latest()
                ->paginate(10)
                ->withQueryString()
        );
    }

    private function applyFilters($query, Request $request)
    {
        return $query
            ->when(
                in_array($request->status, ['todo', 'in_progress', 'done']),
                fn ($q) => $q->where('status', $request->status)
            )
            ->when(
                in_array($request->priority, ['low', 'medium', 'high']),
                fn ($q) => $q->where('priority', $request->priority)
            )
            ->when(
                $request->filled('search'),
                fn ($q) => $q->where('title', 'like', '%' . $request->search . '%')
            );
    }

    public function store(StoreTaskRequest $request, Project $project): JsonResponse
    {
        $data = $request->validated();
        $tagIds = $data['tags'] ?? [];
        unset($data['tags']);

        $task = $project->tasks()->create($data);
        $task->tags()->sync($tagIds);
        $task->load(['assignee', 'tags']);

        return (new TaskResource($task))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Task $task): TaskResource
    {
        Gate::authorize('view', $task);

        $task->load(['project', 'assignee', 'tags']);

        return new TaskResource($task);
    }

    public function update(UpdateTaskRequest $request, Task $task): TaskResource
    {
        $data = $request->validated();
        $tagIds = $data['tags'] ?? [];
        unset($data['tags']);

        $task->update($data);
        $task->tags()->sync($tagIds);
        $task->load(['assignee', 'tags']);

        return new TaskResource($task);
    }

    public function updateStatus(UpdateTaskStatusRequest $request, Task $task): TaskResource
    {
        $task->update([
            'status' => $request->validated('status'),
        ]);

        $task->load(['assignee', 'tags']);

        return new TaskResource($task);
    }

    public function destroy(Task $task): Response
    {
        Gate::authorize('delete', $task);

        $task->delete();

        return response()->noContent();
    }
}
