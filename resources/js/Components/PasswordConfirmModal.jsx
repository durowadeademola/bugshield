import { Lock, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import axios from 'axios';

export default function PasswordConfirmModal({
    isOpen,
    onClose,
    onConfirmed,
}) {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleConfirm = async () => {
        setLoading(true);
        setError('');
        try {
            await axios.post(route('password.confirm'), {
                password: password,
            });
            onConfirmed();
            onClose();
        } catch (err) {
            setError('Incorrect password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[2px]">
            <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.15 }}
                role="dialog"
                aria-modal="true"
                className="relative w-full max-w-md rounded-card bg-surface p-6 text-ink shadow-[0_0_0_1px_rgb(var(--bs-line)),0_24px_64px_-12px_rgb(15_23_42/0.3)]"
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 rounded-lg p-1 text-ink-muted hover:bg-surface-muted hover:text-ink"
                >
                    <X size={18} />
                </button>

                <div className="flex flex-col items-center text-center">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-ink-muted">
                        <Lock size={20} />
                    </span>
                    <h2 className="text-xl font-semibold text-ink">Confirm password</h2>
                    <p className="mt-2 text-[0.95rem] text-ink-muted">
                        Please enter your password to continue with 2FA.
                    </p>
                </div>

                <div className="mt-5">
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        aria-label="Password"
                        className="bs-input"
                    />

                    {error && (
                        <p className="bs-input-error">{error}</p>
                    )}
                </div>

                <div className="mt-6 flex gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="bs-btn-secondary flex-1"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleConfirm}
                        disabled={loading}
                        className="bs-btn-primary flex-1"
                    >
                        {loading ? 'Verifying...' : 'Confirm'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
