import { Head, Link, useForm } from '@inertiajs/react';
import AuthSplitLayout, {
    authButton,
    authError,
    authField,
    authLabel,
    authLink,
    authMuted,
} from '@/Layouts/AuthSplitLayout';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('user.password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Confirm Password" />
            <AuthSplitLayout
                title="Confirm password"
                subtitle="This is a secure area of the application. Please confirm your password before continuing."
            >
                <form className="space-y-5" onSubmit={submit}>
                    <div>
                        <label htmlFor="password" className={authLabel}>
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className={authField(!!errors.password)}
                            autoComplete="current-password"
                            required
                        />
                        {errors.password && <div className={authError}>{errors.password}</div>}
                    </div>

                    <button type="submit" disabled={processing} className={authButton}>
                        {processing ? 'Verifying...' : 'Confirm password'}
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
