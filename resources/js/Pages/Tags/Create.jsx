
import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
    });

    function submit(e) {
        e.preventDefault();
        post('/tags');
    }

    return (
        <AppLayout>
            <Head title="Create Tag" />
            <div className="p-8 max-w-xl">
                <h1 className="text-2xl font-bold mb-6">Create Tag</h1>

                <form onSubmit={submit} className="bg-white p-6 rounded-xl shadow space-y-4">
                    <div>
                        <label className="block mb-1">Tag name</label>
                        <input
                            placeholder="Tag name"
                            className="w-full border p-3 rounded"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                        />
                        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <button disabled={processing}
                        className="bg-blue-600 text-white px-5 py-3 rounded">
                        Save Tag
                    </button>

                    <Link href="/tags" className="ml-3">Cancel</Link>
                </form>
            </div>
        </AppLayout>
    );
}
