
import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Dashboard({ stats }) {
    const { auth } = usePage().props;

    const cards = [
        {
            title: 'My Projects',
            value: stats.myProjects,
            link: '/projects',
        },
        {
            title: 'Assigned Tasks',
            value: stats.assignedTasks,
            link: '/my-tasks',
        },
        {
            title: 'My Open Tasks',
            value: stats.openTasks,
            link: '/my-tasks',
        },
    ];

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <div className="p-8">
                <h1 className="text-3xl font-bold mb-2">
                    Dashboard
                </h1>

                <p className="text-gray-500 mb-8">
                    Welcome back, {auth?.user?.name || 'User'}!
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                    {cards.map(card => (
                        <Link key={card.title} href={card.link}
                            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
                            <p className="text-gray-500">{card.title}</p>
                            <h2 className="text-4xl font-bold mt-3">
                                {card.value}
                            </h2>
                        </Link>
                    ))}
                </div>

                <div className="mt-8 flex gap-4">
                    <Link href="/projects"
                        className="bg-blue-600 text-white px-5 py-3 rounded">
                        Manage Projects
                    </Link>

                    <Link href="/my-tasks"
                        className="border px-5 py-3 rounded bg-white">
                        View My Tasks
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
