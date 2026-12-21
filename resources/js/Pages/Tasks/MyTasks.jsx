import { useEffect, useRef, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import Pagination from '@/Components/Pagination';
import {
    PRIORITY_BADGE_CLASSES,
    STATUS_BADGE_CLASSES,
    STATUS_LABELS,
    formatPriority,
} from '@/utils/taskLabels';

export default function MyTasks({ tasks, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const searchTimeoutRef = useRef(null);
    const filtersRef = useRef(filters);
    filtersRef.current = filters;

    useEffect(() => {
        setSearch(filters.search || '');
    }, [filters.search]);

    useEffect(() => {
        function updateStatus(taskId, status) {
        router.patch(`/tasks/${taskId}/status`, {
            status,
        }, {
            preserveScroll: true,
        });
    }

    return () => clearTimeout(searchTimeoutRef.current);
    }, []);

    function filter(field, value) {
        clearTimeout(searchTimeoutRef.current);
        router.get('/my-tasks', {
            ...filters,
            search,
            [field]: value,
        }, {
            preserveState: true,
            replace: true,
        });
    }

    function handleSearchChange(e) {
        const value = e.target.value;
        setSearch(value);

        clearTimeout(searchTimeoutRef.current);
        searchTimeoutRef.current = setTimeout(() => {
            router.get('/my-tasks', {
                ...filtersRef.current,
                search: value,
            }, {
                preserveState: true,
                replace: true,
            });
        }, 300);
    }

    function updateStatus(taskId, status) {
        router.patch(`/tasks/${taskId}/status`, {
            status,
        }, {
            preserveScroll: true,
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
                        value={search}
                        onChange={handleSearchChange}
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
                                    <td className="p-4">
                                        <select
                                            aria-label={`Status for ${task.title}`}
                                            value={task.status}
                                            onChange={e => updateStatus(task.id, e.target.value)}
                                            className={`border rounded px-2.5 py-1.5 text-sm font-medium ${STATUS_BADGE_CLASSES[task.status] ?? 'bg-white text-gray-800'}`}
                                        >
                                            {Object.entries(STATUS_LABELS).map(([value, label]) => (
                                                <option key={value} value={value} className="bg-white text-gray-900">
                                                    {label}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${PRIORITY_BADGE_CLASSES[task.priority] ?? 'bg-gray-100 text-gray-800'}`}>
                                            {formatPriority(task.priority)}
                                        </span>
                                    </td>
                                    <td className="p-4">{task.due_date || '-'}</td>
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