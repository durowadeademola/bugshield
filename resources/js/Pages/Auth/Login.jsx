import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthSplitLayout, {
    authButton,
    authError,
    authField,
    authLabel,
    authLink,
    authMuted,
    authStatus,
} from '@/Layouts/AuthSplitLayout';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Login" />
            <AuthSplitLayout title="Welcome back" subtitle="Kindly enter your details to log in.">
                {status && <div className={`mb-6 ${authStatus}`}>{status}</div>}

                <form className="space-y-5" onSubmit={submit}>
                    <div>
                        <label htmlFor="email" className={authLabel}>Email address</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            placeholder="you@example.com"
                            className={authField(!!errors.email)}
                        />
                        {errors.email && <div className={authError}>{errors.email}</div>}
                    </div>

                    <div>
                        <label htmlFor="password" className={authLabel}>Password</label>
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            placeholder="••••••••"
                            className={authField(!!errors.password)}
                        />
                        {errors.password && <div className={authError}>{errors.password}</div>}
                    </div>

                    <div className="flex items-center justify-between text-[0.95rem]">
                        <label className="flex items-center gap-2.5 text-slate-600">
                            <input
                                type="checkbox"
                                name="remember"
                                checked={data.remember}
                                onChange={e => setData('remember', e.target.checked)}
                                className="h-4 w-4 rounded border-slate-300 bg-[#f1f4f8] text-auth-panel focus:ring-blue-700"
                            />
                            <span>Remember me</span>
                        </label>
                        {canResetPassword && (
                            <Link href={route('password.request')} className={authLink}>
                                Forgot password?
                            </Link>
                        )}
                    </div>

                    <button type="submit" disabled={processing} className={authButton}>
                        {processing ? 'Please wait...' : 'Log in'}
                    </button>
                </form>

                <p className={`mt-8 ${authMuted}`}>
                    Don’t have an account?{" "}
                    <Link href="/register" className={authLink}>
                        Sign up
                    </Link>
                </p>

                <p className="mt-6 text-center text-sm leading-relaxed text-slate-500">
                    By continuing, you agree to Bluestrike&apos;s{' '}
                    <Link href={route('terms')} className="text-slate-700 underline underline-offset-4 hover:text-slate-900">
                        Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href={route('privacy')} className="text-slate-700 underline underline-offset-4 hover:text-slate-900">
                        Privacy Policy
                    </Link>.
                </p>
            </AuthSplitLayout>
        </>
    );
}
