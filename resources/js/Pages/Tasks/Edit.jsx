import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Edit({ task, users, tags }) {
    const { data, setData, put, processing, errors } = useForm({
        title: task.title,
        description: task.description || '',
        status: task.status,
        priority: task.priority,
        assigned_to: task.assigned_to || '',
        due_date: task.due_date ? String(task.due_date).slice(0, 10) : '',
        tags: task.tags.map(tag => tag.id),
    });

    function submit(e) {
        e.preventDefault();
        put(`/tasks/${task.id}`);
    }

    function toggleTag(id) {
        setData('tags', data.tags.includes(id)
            ? data.tags.filter(tag => tag !== id)
            : [...data.tags, id]);
    }

    return (
        <AppLayout>
            <Head title="Edit Task" />

            <div className="p-8 max-w-2xl">
                <h1 className="text-2xl font-bold mb-6">Edit Task</h1>

                <form onSubmit={submit} className="bg-white p-6 rounded-xl shadow space-y-4">

                    <div>
                        <label className="block mb-1">Title</label>
                        <input
                            className="w-full border p-3 rounded"
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                        />
                        {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Description</label>
                        <textarea
                            className="w-full border p-3 rounded"
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                        />
                        {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Assignee</label>
                        <select
                            className="w-full border p-3 rounded"
                            value={data.assigned_to}
                            onChange={e => setData('assigned_to', e.target.value)}>
                            <option value="">Unassigned</option>
                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>
                        {errors.assigned_to && <p className="text-red-600 text-sm mt-1">{errors.assigned_to}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Status</label>
                        <select
                            className="w-full border p-3 rounded"
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}>
                            <option value="todo">To do</option>
                            <option value="in_progress">In progress</option>
                            <option value="done">Done</option>
                        </select>
                        {errors.status && <p className="text-red-600 text-sm mt-1">{errors.status}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Priority</label>
                        <select
                            className="w-full border p-3 rounded"
                            value={data.priority}
                            onChange={e => setData('priority', e.target.value)}>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                        {errors.priority && <p className="text-red-600 text-sm mt-1">{errors.priority}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Due date</label>
                        <input
                            type="date"
                            className="w-full border p-3 rounded"
                            value={data.due_date}
                            onChange={e => setData('due_date', e.target.value)}
                        />
                        {errors.due_date && <p className="text-red-600 text-sm mt-1">{errors.due_date}</p>}
                    </div>

                    <div>
                        <label className="font-semibold">Tags</label>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            {tags.map(tag => (
                                <label key={tag.id} className="flex gap-2">
                                    <input
                                        type="checkbox"
                                        checked={data.tags.includes(tag.id)}
                                        onChange={() => toggleTag(tag.id)}
                                    />
                                    {tag.name}
                                </label>
                            ))}
                        </div>
                        {errors.tags && <p className="text-red-600 text-sm mt-1">{errors.tags}</p>}
                    </div>

                    <button disabled={processing}
                        className="bg-blue-600 text-white px-5 py-3 rounded">
                        Update Task
                    </button>

                    <Link href={`/tasks/${task.id}`} className="ml-4">
                        Cancel
                    </Link>
                </form>
            </div>
        </AppLayout>
    );
}
