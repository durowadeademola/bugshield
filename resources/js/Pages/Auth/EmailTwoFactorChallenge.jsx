import { Head, useForm, usePage, Link } from '@inertiajs/react';
import AuthSplitLayout, {
    authButton,
    authError,
    authField,
    authLabel,
    authLink,
    authMuted,
    authStatus,
} from '@/Layouts/AuthSplitLayout';

export default function EmailTwoFactorChallenge() {
    const { flash = {} } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        code: '',
    });

    const resendForm = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('2fa.email.verify'));
    };

    const resendCode = (e) => {
        e.preventDefault();
        resendForm.post(route('2fa.email.resend'));
    };

    return (
        <>
            <Head title="Email 2FA Verification" />
            <AuthSplitLayout
                title="Enter 2FA code"
                subtitle="Enter the 6-digit code sent to your email address to complete your login."
            >
                {flash.status && <div className={`mb-6 ${authStatus}`}>{flash.status}</div>}

                <form className="space-y-5" onSubmit={submit}>
                    <div>
                        <label htmlFor="code" className={authLabel}>2FA code</label>
                        <input
                            id="code"
                            type="text"
                            name="code"
                            value={data.code}
                            onChange={(e) => setData('code', e.target.value)}
                            className={`${authField(!!errors.code)} tracking-[0.2em] placeholder:tracking-normal`}
                            placeholder="Enter code"
                            autoComplete="one-time-code"
                            autoFocus
                            required
                        />
                        {errors.code && <div className={authError}>{errors.code}</div>}
                    </div>

                    <button type="submit" disabled={processing} className={authButton}>
                        {processing ? 'Please wait...' : 'Verify code'}
                    </button>
                </form>

                <p className={`mt-8 ${authMuted}`}>
                    Didn't receive the code?{' '}
                    <button
                        onClick={resendCode}
                        disabled={resendForm.processing}
                        className={`${authLink} disabled:opacity-60`}
                    >
                        {resendForm.processing ? 'Please wait...' : 'Resend code'}
                    </button>
                </p>

                <p className={`mt-4 ${authMuted}`}>
                    <Link href={route('login')} className={authLink}>
                        Go back to login
                    </Link>
                </p>
            </AuthSplitLayout>
        </>
    );
}
