
import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        deadline: '',
    });

    function submit(e) {
        e.preventDefault();
        post('/projects');
    }

    return (
        <AppLayout>
            <Head title="Create Project" />

            <div className="p-8 max-w-2xl">
                <h1 className="text-2xl font-bold mb-6">Create Project</h1>

                <form onSubmit={submit} className="space-y-5 bg-white p-6 rounded-xl shadow">
                    <div>
                        <label className="block mb-1">Project name</label>
                        <input
                            className="w-full border p-3 rounded"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                        />
                        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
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
                        <label className="block mb-1">Deadline</label>
                        <input
                            type="date"
                            min={new Date().toISOString().slice(0, 10)}
                            className="w-full border p-3 rounded"
                            value={data.deadline}
                            onChange={e => setData('deadline', e.target.value)}
                        />
                        {errors.deadline && <p className="text-red-600 text-sm mt-1">{errors.deadline}</p>}
                    </div>

                    <button disabled={processing}
                        className="bg-blue-600 text-white px-5 py-3 rounded">
                        Create Project
                    </button>

                    <Link href="/projects" className="ml-4">Cancel</Link>
                </form>
            </div>
        </AppLayout>
    );
}
