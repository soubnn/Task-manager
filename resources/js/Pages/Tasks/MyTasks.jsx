import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function MyTasks({ tasks, filters }) {
    function filter(field, value) {
        router.get('/my-tasks', {
            ...filters,
            [field]: value,
        }, {
            preserveState: true,
            replace: true,
        });
    }

    return (
        <AppLayout>
            <Head title="My Tasks" />

            <div className="p-8">
                <h1 className="text-2xl font-bold mb-6">My Tasks</h1>

                <div className="flex flex-wrap gap-3 mb-6">
                    <input
                        placeholder="Search task title..."
                        defaultValue={filters.search || ''}
                        onChange={e => filter('search', e.target.value)}
                        className="border p-3 rounded bg-white"
                    />

                    <select
                        value={filters.status || ''}
                        onChange={e => filter('status', e.target.value)}
                        className="border p-3 rounded bg-white">
                        <option value="">All statuses</option>
                        <option value="todo">To do</option>
                        <option value="in_progress">In progress</option>
                        <option value="done">Done</option>
                    </select>

                    <select
                        value={filters.priority || ''}
                        onChange={e => filter('priority', e.target.value)}
                        className="border p-3 rounded bg-white">
                        <option value="">All priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>

                <div className="bg-white rounded-xl shadow overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b bg-gray-50">
                                <th className="p-4">Task</th>
                                <th className="p-4">Project</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Priority</th>
                                <th className="p-4">Due date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.data.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-6 text-center text-gray-500">
                                        No tasks assigned to you.
                                    </td>
                                </tr>
                            )}

                            {tasks.data.map(task => (
                                <tr key={task.id} className="border-b">
                                    <td className="p-4">
                                        <Link href={`/tasks/${task.id}`}
                                            className="text-blue-600 hover:underline">
                                            {task.title}
                                        </Link>
                                    </td>
                                    <td className="p-4">{task.project.name}</td>
                                    <td className="p-4">{task.status}</td>
                                    <td className="p-4">{task.priority}</td>
                                    <td className="p-4">{task.due_date || '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                    {tasks.links.map((link, i) => (
                        <button
                            key={i}
                            disabled={!link.url}
                            onClick={() => router.visit(link.url)}
                            className={`border rounded px-3 py-2 text-sm ${
                                link.active ? 'bg-blue-600 text-white border-blue-600' : 'bg-white'
                            } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}