
import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    function submit(e) {
        e.preventDefault();
        post('/register');
    }

    return (
        <>
            <Head title="Register" />

            <div className="min-h-screen flex items-center justify-center p-4">
                <form onSubmit={submit}
                    className="bg-white p-8 rounded-xl shadow w-full max-w-md space-y-4">

                    <h1 className="text-2xl font-bold">Create account</h1>

                    {[
                        ['name', 'Full name', 'text'],
                        ['email', 'Email address', 'email'],
                        ['phone', 'Phone number', 'text'],
                        ['password', 'Password', 'password'],
                        ['password_confirmation', 'Confirm password', 'password'],
                    ].map(([field, label, type]) => (
                        <div key={field}>
                            <label className="block mb-1">{label}</label>

                            <input
                                type={type}
                                value={data[field]}
                                onChange={e => setData(field, e.target.value)}
                                className="w-full border rounded-lg p-3"
                            />

                            {errors[field] && (
                                <p className="text-red-600 text-sm mt-1">
                                    {errors[field]}
                                </p>
                            )}
                        </div>
                    ))}

                    <button disabled={processing}
                        className="w-full bg-blue-600 text-white p-3 rounded-lg">
                        {processing ? 'Registering...' : 'Register'}
                    </button>

                    <p className="text-center text-sm">
                        Already registered? <Link href="/login" className="text-blue-600">Login</Link>
                    </p>
                </form>
            </div>
        </>
    );
}
