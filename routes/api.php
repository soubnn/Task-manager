<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\TagController;
use App\Http\Controllers\Api\TaskController;
use Illuminate\Support\Facades\Route;

Route::name('api.')->group(function () {
    Route::post('/register', [AuthController::class, 'register'])->name('register');
    Route::post('/login', [AuthController::class, 'login'])->name('login');

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
        Route::get('/user', [AuthController::class, 'me'])->name('user');
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

        Route::apiResource('projects', ProjectController::class);
        Route::get('/projects/{project}/tasks', [TaskController::class, 'projectTasks'])
            ->name('projects.tasks.index');
        Route::post('/projects/{project}/tasks', [TaskController::class, 'store'])
            ->name('projects.tasks.store');

        Route::get('/my-tasks', [TaskController::class, 'index'])->name('tasks.mine');
        Route::apiResource('tasks', TaskController::class)->only(['show', 'update', 'destroy']);
        Route::patch('/tasks/{task}/status', [TaskController::class, 'updateStatus'])
            ->name('tasks.status');

        Route::apiResource('tags', TagController::class)->except(['show']);
    });
});
