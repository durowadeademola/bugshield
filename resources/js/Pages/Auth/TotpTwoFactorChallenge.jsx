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

export default function TwoFactorChallenge() {
    const { flash = {} } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        code: '',
        recovery_code: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('2fa.totp.verify'));
    };

    return (
        <>
            <Head title="Two-Factor Authentication" />
            <AuthSplitLayout
                title="Two-factor challenge"
                subtitle="Enter your 6-digit authentication code or a recovery code to log in."
            >
                {flash.status && <div className={`mb-6 ${authStatus}`}>{flash.status}</div>}

                <form className="space-y-5" onSubmit={submit}>
                    <div>
                        <label htmlFor="code" className={authLabel}>Authentication code</label>
                        <input
                            id="code"
                            type="text"
                            name="code"
                            value={data.code}
                            onChange={(e) => setData('code', e.target.value)}
                            className={`${authField(!!errors.code)} tracking-[0.2em] placeholder:tracking-normal`}
                            placeholder="Enter 6-digit code"
                            autoComplete="one-time-code"
                            inputMode="numeric"
                            autoFocus
                        />
                        {errors.code && <div className={authError}>{errors.code}</div>}
                    </div>

                    <div>
                        <label htmlFor="recovery_code" className={authLabel}>Or recovery code</label>
                        <input
                            id="recovery_code"
                            type="text"
                            name="recovery_code"
                            value={data.recovery_code}
                            onChange={(e) => setData('recovery_code', e.target.value)}
                            className={authField(!!errors.recovery_code)}
                            placeholder="Enter recovery code"
                        />
                        {errors.recovery_code && <div className={authError}>{errors.recovery_code}</div>}
                    </div>

                    <button type="submit" disabled={processing} className={authButton}>
                        {processing ? 'Please wait...' : 'Verify'}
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
