
import React from 'react';
import { Link, router, usePage } from '@inertiajs/react';

export default function AppLayout({ children }) {
    const { url, props } = usePage();
    const { auth, flash } = props;

    const navItems = [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Projects', href: '/projects' },
        { label: 'My Tasks', href: '/my-tasks' },
        { label: 'Tags', href: '/tags' },
    ];

    function logout() {
        router.post('/logout');
    }

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <header className="bg-white shadow-sm border-b">
                <div className="px-6 py-4 flex justify-between items-center">
                    <Link href="/dashboard"
                        className="font-bold text-xl text-blue-600">
                        Task Manager
                    </Link>

                    <span className="text-gray-600 font-medium">
                        {auth?.user?.name}
                    </span>
                </div>
            </header>

            <div className="flex flex-1">
                <aside className="w-60 bg-white border-r flex flex-col justify-between p-4">
                    <nav className="space-y-1">
                        {navItems.map(item => {
                            const active = url.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`block px-3 py-2 rounded ${
                                        active
                                            ? 'bg-blue-50 text-blue-600 font-medium'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}>
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="pt-4 border-t">
                        <button
                            onClick={logout}
                            className="w-full text-left px-3 py-2 rounded text-red-600 hover:bg-red-50">
                            Logout
                        </button>
                    </div>
                </aside>

                <div className="flex-1">
                    {flash?.success && (
                        <div className="max-w-7xl mx-auto mt-5 px-6">
                            <div className="bg-green-100 text-green-800 p-3 rounded">
                                {flash.success}
                            </div>
                        </div>
                    )}

                    <main className="max-w-7xl mx-auto">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
