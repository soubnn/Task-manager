import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import {
    PRIORITY_BADGE_CLASSES,
    STATUS_BADGE_CLASSES,
    formatPriority,
    formatStatus,
} from '@/utils/taskLabels';

export default function Show({ task, canEdit, canChangeStatus }) {
    const { errors } = usePage().props;

    function updateStatus(e) {
        router.patch(`/tasks/${task.id}/status`, {
            status: e.target.value,
        });
    }

    function removeTask() {
        if (confirm('Delete this task?')) {
            router.delete(`/tasks/${task.id}`);
        }
    }

    return (
        <AppLayout>
            <Head title={task.title} />

            <div className="p-8 max-w-3xl">
                <h1 className="text-2xl font-bold">{task.title}</h1>

                <p className="text-gray-600 mt-2">{task.description}</p>

                <div className="bg-white p-6 rounded-xl shadow mt-6 space-y-3">
                    <p><strong>Project:</strong> {task.project.name}</p>
                    <p><strong>Assignee:</strong> {task.assignee?.name || 'Unassigned'}</p>
                    <p>
                        <strong>Priority:</strong>{' '}
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${PRIORITY_BADGE_CLASSES[task.priority] ?? 'bg-gray-100 text-gray-800'}`}>
                            {formatPriority(task.priority)}
                        </span>
                    </p>
                    <p><strong>Due date:</strong> {task.due_date || '-'}</p>

                    <div>
                        <strong>Tags:</strong>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {task.tags.length === 0 && (
                                <span className="text-gray-500 text-sm">No tags</span>
                            )}
                            {task.tags.map(tag => (
                                <span key={tag.id}
                                    className="bg-blue-100 px-3 py-1 rounded">
                                    {tag.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <strong>Status:</strong>

                        {canChangeStatus ? (
                            <select
                                value={task.status}
                                onChange={updateStatus}
                                className="border rounded p-2 ml-3">
                                <option value="todo">To do</option>
                                <option value="in_progress">In progress</option>
                                <option value="done">Done</option>
                            </select>
                        ) : (
                            <span className={`inline-block ml-3 px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_BADGE_CLASSES[task.status] ?? 'bg-gray-100 text-gray-800'}`}>
                                {formatStatus(task.status)}
                            </span>
                        )}

                        {errors?.status && (
                            <p className="text-red-600 text-sm mt-1">{errors.status}</p>
                        )}
                    </div>

                    {canEdit && (
                        <div className="flex gap-3 pt-4">
                            <Link href={`/tasks/${task.id}/edit`}
                                className="bg-blue-600 text-white px-4 py-2 rounded">
                                Edit
                            </Link>

                            <button onClick={removeTask}
                                className="bg-red-600 text-white px-4 py-2 rounded">
                                Delete
                            </button>
                        </div>
                    )}
                </div>

                {canEdit && (
                    <div className="mt-4">
                        <Link href={`/projects/${task.project_id}`} className="text-blue-600 hover:underline">
                            &larr; Back to project
                        </Link>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
