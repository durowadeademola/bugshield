import { Head, Link, useForm } from '@inertiajs/react';
import AuthSplitLayout, { authButton, authStatus } from '@/Layouts/AuthSplitLayout';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <>
            <Head title="Email Verification" />
            <AuthSplitLayout
                title="Verify your email"
                subtitle="Before getting started, please verify your email address by clicking the link we just sent. If you didn’t receive the email, we’ll send another."
            >
                {status === 'verification-link-sent' && (
                    <div className={`mb-6 ${authStatus}`}>
                        A new verification link has been sent to your email.
                    </div>
                )}

                <form onSubmit={submit}>
                    <button type="submit" disabled={processing} className={authButton}>
                        {processing ? 'Sending...' : 'Resend verification email'}
                    </button>
                </form>

                <div className="mt-8 flex items-center justify-between text-[0.95rem] text-slate-500">
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="underline underline-offset-4 hover:text-slate-900"
                    >
                        Log out
                    </Link>

                    <Link
                        href={route('login')}
                        className="underline underline-offset-4 hover:text-slate-900"
                    >
                        Go back to login
                    </Link>
                </div>
            </AuthSplitLayout>
        </>
    );
}
