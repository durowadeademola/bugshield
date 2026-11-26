import { Head, useForm, Link } from '@inertiajs/react';
import AuthSplitLayout, {
    authButton,
    authError,
    authField,
    authLabel,
    authLink,
    authMuted,
    authStatus,
} from '@/Layouts/AuthSplitLayout';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <>
            <Head title="Forgot Password" />
            <AuthSplitLayout
                title="Forgot password"
                subtitle="Enter your email address and we’ll send you a link to reset your password."
            >
                {status && <div className={`mb-6 ${authStatus}`}>{status}</div>}

                <form className="space-y-5" onSubmit={submit}>
                    <div>
                        <label htmlFor="email" className={authLabel}>Email address</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className={authField(!!errors.email)}
                            autoComplete="username"
                            required
                        />
                        {errors.email && <div className={authError}>{errors.email}</div>}
                    </div>

                    <button type="submit" disabled={processing} className={authButton}>
                        {processing ? 'Sending...' : 'Send password reset link'}
                    </button>
                </form>

                <p className={`mt-8 ${authMuted}`}>
                    <Link href={route('login')} className={authLink}>
                        Go back to login
                    </Link>
                </p>
            </AuthSplitLayout>
        </>
    );
}
