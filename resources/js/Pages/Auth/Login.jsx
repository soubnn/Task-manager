
import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    function submit(e) {
        e.preventDefault();
        post('/login');
    }

    return (
        <>
            <Head title="Login" />

            <div className="min-h-screen flex items-center justify-center p-4">
                <form onSubmit={submit}
                    className="bg-white p-8 rounded-xl shadow w-full max-w-md space-y-4">

                    <h1 className="text-2xl font-bold">Welcome back</h1>

                    <div>
                        <label>Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="w-full border p-3 rounded-lg"
                        />
                        {errors.email && (
                            <p className="text-red-600 text-sm">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label>Password</label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="w-full border p-3 rounded-lg"
                        />
                        {errors.password && (
                            <p className="text-red-600 text-sm">{errors.password}</p>
                        )}
                    </div>

                    <button disabled={processing}
                        className="w-full bg-blue-600 text-white p-3 rounded-lg">
                        Login
                    </button>

                    <p className="text-center">
                        No account? <Link href="/register" className="text-blue-600">Register</Link>
                    </p>
                </form>
            </div>
        </>
    );
}
