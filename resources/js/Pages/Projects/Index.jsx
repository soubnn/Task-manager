
import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Index({ projects }) {
    function removeProject(id) {
        if (confirm('Are you sure you want to delete this project?')) {
            router.delete(`/projects/${id}`);
        }
    }

    return (
        <AppLayout>
            <Head title="My Projects" />

            <div className="p-8">
                <div className="flex justify-between mb-6">
                    <h1 className="text-2xl font-bold">My Projects</h1>

                    <Link href="/projects/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded">
                        Create Project
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b bg-gray-50">
                                <th className="p-4">Project</th>
                                <th className="p-4">Tasks</th>
                                <th className="p-4">Completed</th>
                                <th className="p-4">Deadline</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {projects.data.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-6 text-center text-gray-500">
                                        No projects found.
                                    </td>
                                </tr>
                            )}

                            {projects.data.map(project => (
                                <tr key={project.id} className="border-b">
                                    <td className="p-4">
                                        <Link href={`/projects/${project.id}`}
                                            className="text-blue-600 hover:underline">
                                            {project.name}
                                        </Link>
                                    </td>

                                    <td className="p-4">{project.tasks_count}</td>

                                    <td className="p-4">{project.done_tasks_count}</td>

                                    <td className="p-4">{project.deadline || '-'}</td>

                                    <td className="p-4 space-x-3">
                                        <Link href={`/projects/${project.id}/edit`}
                                            className="text-gray-700 hover:underline">
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => removeProject(project.id)}
                                            className="text-red-600 hover:underline">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                    {projects.links.map((link, i) => (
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
