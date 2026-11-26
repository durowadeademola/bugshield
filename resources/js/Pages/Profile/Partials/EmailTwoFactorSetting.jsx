import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import Dialogue from '@/Components/Dialogue';

export default function EmailTwoFactorSetting({ user }) {
    const { data, setData, put, processing, recentlySuccessful } = useForm({
        email_two_factor_enabled: user?.email_two_factor_enabled ?? false,
    });

    const [dialogue, setDialogue] = useState({
        isOpen: false,
        type: 'success',
        title: '',
        message: '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('email-2fa'), {
            preserveScroll: true,
            onSuccess: () => {
                setDialogue({
                    isOpen: true,
                    type: 'success',
                    title: data.email_two_factor_enabled ? 'Enabled!' : 'Disabled!',
                    message: `Email Two Factor Authentication has been ${data.email_two_factor_enabled ? 'enabled' : 'disabled'}.`,
                });
            },
            onError: () => {
                setDialogue({
                    isOpen: true,
                    type: 'error',
                    title: 'Failed!',
                    message: 'There was a problem updating your settings.',
                });
            },
        });
    };

    return (
        <form onSubmit={submit} className="space-y-5">
            {/* Dialogue box */}
            <Dialogue
                isOpen={dialogue.isOpen}
                type={dialogue.type}
                title={dialogue.title}
                message={dialogue.message}
                onClose={() => setDialogue({ ...dialogue, isOpen: false })}
            />

            <div className="flex items-center justify-between gap-4">
                <span className="text-[0.95rem] text-ink-soft">
                    Enable or Disable Email Two-Factor Authentication
                </span>
                <label className="relative inline-flex flex-shrink-0 cursor-pointer items-center">
                    <input
                        type="checkbox"
                        checked={data.email_two_factor_enabled}
                        onChange={(e) =>
                            setData('email_two_factor_enabled', e.target.checked)
                        }
                        className="sr-only peer"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-slate-300 transition-colors duration-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:content-[''] peer-checked:bg-navy peer-checked:after:translate-x-full peer-focus-visible:ring-2 peer-focus-visible:ring-navy peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface dark:bg-slate-600 dark:peer-checked:bg-slate-200 dark:peer-checked:after:bg-slate-900"></div>
                </label>
            </div>

            <button type="submit" disabled={processing}
                className={user.email_two_factor_enabled ? 'bs-btn-danger' : 'bs-btn-primary'}
            >
                {user.email_two_factor_enabled ? 'Disable' : 'Enable'} Email 2FA
            </button>
        </form>
    );
}
