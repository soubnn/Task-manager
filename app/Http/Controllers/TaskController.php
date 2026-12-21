<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Requests\UpdateTaskStatusRequest;
use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use App\Models\Tag;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $tasks = auth()->user()->assignedTasks()
            ->with(['project', 'tags'])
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
            )
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Tasks/MyTasks', [
            'tasks' => $tasks,
            'filters' => $request->only('status', 'priority', 'search'),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Project $project)
    {
        Gate::authorize('create', [Task::class, $project]);

        return Inertia::render('Tasks/Create', [
            'project' => $project,
            'users' => User::select('id', 'name')->orderBy('name')->get(),
            'tags' => Tag::select('id', 'name')->orderBy('name')->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTaskRequest $request, Project $project)
    {
        $data = $request->validated();

        $tagIds = $data['tags'] ?? [];

        unset($data['tags']);

        $task = $project->tasks()->create($data);

        $task->tags()->sync($tagIds);

        return redirect()->route('projects.show', $project)
            ->with('success', 'Task created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Task $task)
    {
        Gate::authorize('view', $task);

        $task->load(['project.user', 'assignee', 'tags']);

        return Inertia::render('Tasks/Show', [
            'task' => $task,
            'canEdit' => auth()->user()->can('update', $task),
            'canChangeStatus' => auth()->user()->can('updateStatus', $task),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Task $task)
    {
        Gate::authorize('update', $task);

        $task->load('tags');

        return Inertia::render('Tasks/Edit', [
            'task' => $task,
            'users' => User::select('id', 'name')->orderBy('name')->get(),
            'tags' => Tag::select('id', 'name')->orderBy('name')->get(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskRequest $request, Task $task)
    {
        $data = $request->validated();

        $tagIds = $data['tags'] ?? [];

        unset($data['tags']);

        $task->update($data);

        // Removes unselected tags and attaches selected tags.
        $task->tags()->sync($tagIds);

        return redirect()->route('tasks.show', $task)
            ->with('success', 'Task updated successfully.');
    }

    public function updateStatus(UpdateTaskStatusRequest $request, Task $task)
    {
        $task->update([
            'status' => $request->validated('status'),
        ]);

        return back()->with('success', 'Task status updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Task $task)
    {
        Gate::authorize('delete', $task);

        $projectId = $task->project_id;

        $task->delete();

        return redirect()->route('projects.show', $projectId)
            ->with('success', 'Task deleted successfully.');
    }
}
