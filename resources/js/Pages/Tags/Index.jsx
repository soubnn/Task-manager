import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import Pagination from '@/Components/Pagination';

export default function Index({ tags }) {
    function remove(id) {
        if (confirm('Delete this tag? Tasks will not be deleted.')) {
            router.delete(`/tags/${id}`);
        }
    }

    return (
        <AppLayout>
            <Head title="Tags" />

            <div className="p-8">
                <div className="flex justify-between mb-6">
                    <h1 className="text-2xl font-bold">Tags</h1>

                    <Link href="/tags/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded">
                        Create Tag
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow">
                    {tags.data.length === 0 && (
                        <div className="p-6 text-center text-gray-500">
                            No tags found.
                        </div>
                    )}

                    {tags.data.map(tag => (
                        <div key={tag.id}
                            className="p-4 border-b flex justify-between items-center">
                            <div>
                                <strong>{tag.name}</strong>
                                <p className="text-sm text-gray-500">
                                    {tag.tasks_count} tasks
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <Link href={`/tags/${tag.id}/edit`} className="hover:underline">Edit</Link>
                                <button onClick={() => remove(tag.id)}
                                    className="text-red-600 hover:underline">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <Pagination links={tags.links} />
            </div>
        </AppLayout>
    );
}
