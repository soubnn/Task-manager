import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import Pagination from '@/Components/Pagination';
import {
    PRIORITY_BADGE_CLASSES,
    STATUS_BADGE_CLASSES,
    formatPriority,
    formatStatus,
} from '@/utils/taskLabels';

export default function Show({ project, tasks, filters }) {
    function filter(status) {
        router.get(`/projects/${project.id}`, {
            status,
        }, {
            preserveState: true,
            replace: true,
        });
    }

    const activeStatus = filters.status || '';

    return (
        <AppLayout>
            <Head title={project.name} />

            <div className="p-8">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-2xl font-bold">{project.name}</h1>
                        <p className="text-gray-600 mt-1">{project.description}</p>
                        <p className="text-sm text-gray-500 mt-2">Deadline: {project.deadline || '-'}</p>
                    </div>

                    <div className="flex gap-3">
                        <Link href={`/projects/${project.id}/edit`}
                            className="border px-4 py-2 rounded bg-white">
                            Edit Project
                        </Link>
                        <Link href={`/projects/${project.id}/tasks/create`}
                            className="bg-blue-600 text-white px-4 py-2 rounded">
                            Add Task
                        </Link>
                    </div>
                </div>

                <div className="flex gap-3 my-6">
                    {['', 'todo', 'in_progress', 'done'].map(status => (
                        <button
                            key={status || 'all'}
                            onClick={() => filter(status)}
                            className={`border px-4 py-2 rounded ${
                                activeStatus === status ? 'bg-blue-100 border-blue-400' : 'bg-white'
                            }`}>
                            {status ? formatStatus(status) : 'All'}
                        </button>
                    ))}
                </div>

                <div className="bg-white rounded-xl shadow overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b bg-gray-50">
                                <th className="p-4">Task</th>
                                <th className="p-4">Assignee</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Priority</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.data.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-6 text-center text-gray-500">
                                        No tasks found.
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
                                    <td className="p-4">{task.assignee?.name || '-'}</td>
                                    <td className="p-4">
                                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_BADGE_CLASSES[task.status] ?? 'bg-gray-100 text-gray-800'}`}>
                                            {formatStatus(task.status)}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${PRIORITY_BADGE_CLASSES[task.priority] ?? 'bg-gray-100 text-gray-800'}`}>
                                            {formatPriority(task.priority)}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <Link href={`/tasks/${task.id}`} className="text-blue-600 hover:underline">
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Pagination links={tasks.links} />
            </div>
        </AppLayout>
    );
}
