import { AlertTriangle, CheckCircle2, X, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ICONS = {
    confirm: { Icon: AlertTriangle, tone: 'bg-red-50 text-red-600 dark:bg-red-400/10 dark:text-red-400' },
    success: { Icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400' },
    error: { Icon: XCircle, tone: 'bg-red-50 text-red-600 dark:bg-red-400/10 dark:text-red-400' },
};

// Filament-style modal: white card with a hairline, a soft icon chip, heading,
// muted description and right-aligned actions.
export default function Dialogue({
    isOpen,
    onClose,
    type = 'confirm',
    title,
    message,
    onConfirm,
    confirmText = 'Confirm',
}) {
    if (!isOpen) return null;

    const { Icon, tone } = ICONS[type] ?? ICONS.confirm;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[2px]" onClick={onClose}>
            <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.15 }}
                onClick={(e) => e.stopPropagation()}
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
                    <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${tone}`}>
                        <Icon size={22} />
                    </span>
                    <h2 className="text-xl font-semibold text-ink">{title}</h2>
                    {message && <p className="mt-2 text-[0.95rem] text-ink-muted">{message}</p>}
                </div>

                <div className="mt-6 flex gap-3">
                    {type === 'confirm' ? (
                        <>
                            <button type="button" onClick={onClose} className="bs-btn-secondary flex-1">
                                Cancel
                            </button>
                            <button type="button" onClick={onConfirm} className="bs-btn-danger flex-1">
                                {confirmText}
                            </button>
                        </>
                    ) : (
                        <button type="button" onClick={onClose} className="bs-btn-secondary flex-1">
                            Close
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
