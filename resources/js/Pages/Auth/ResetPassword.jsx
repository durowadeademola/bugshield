import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import AuthSplitLayout, {
    authButton,
    authError,
    authField,
    authLabel,
    authToggle,
} from '@/Layouts/AuthSplitLayout';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Reset Password" />
            <AuthSplitLayout title="Reset password" subtitle="Enter a new password for your account.">
                <form className="space-y-5" onSubmit={submit}>
                    {/* Email */}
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
                        />
                        {errors.email && <div className={authError}>{errors.email}</div>}
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className={authLabel}>New password</label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className={`${authField(!!errors.password)} pr-12`}
                                autoComplete="new-password"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={authToggle}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        {errors.password && <div className={authError}>{errors.password}</div>}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="password_confirmation" className={authLabel}>Confirm password</label>
                        <div className="relative">
                            <input
                                id="password_confirmation"
                                type={showConfirm ? 'text' : 'password'}
                                name="password_confirmation"
                                value={data.password_confirmation}
                                onChange={(e) =>
                                    setData('password_confirmation', e.target.value)
                                }
                                className={`${authField(!!errors.password_confirmation)} pr-12`}
                                autoComplete="new-password"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirm(!showConfirm)}
                                className={authToggle}
                                aria-label={showConfirm ? 'Hide password' : 'Show password'}
                            >
                                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        {errors.password_confirmation && (
                            <div className={authError}>{errors.password_confirmation}</div>
                        )}
                    </div>

                    <button type="submit" disabled={processing} className={authButton}>
                        {processing ? 'Resetting...' : 'Reset password'}
                    </button>
                </form>
            </AuthSplitLayout>
        </>
    );
}
