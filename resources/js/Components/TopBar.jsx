import { useEffect, useRef, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Bell, Check, Menu } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeToggle from '@/Components/ThemeToggle';

function timeAgo(dateStr) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
}

// Blueflow has no full-width topbar: the content area just carries a small
// row of controls pinned top-right on the canvas (plus, on mobile, the menu
// button and wordmark, since the sidebar is a drawer there).
export default function TopBar({ user, onOpenMenu }) {
    const [bellOpen, setBellOpen] = useState(false);
    const bellRef = useRef(null);

    const notifications = user?.notifications ?? [];
    const unreadCount = user?.unreadNotifications ?? 0;

    useEffect(() => {
        const handler = (e) => {
            if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const markAllRead = () => {
        router.post('/notifications/update', {}, { preserveScroll: true });
        setBellOpen(false);
    };

    return (
        <div className="flex items-center gap-2 pt-4 lg:pt-5">
            <div className="flex items-center gap-2 lg:hidden">
                <button
                    type="button"
                    onClick={onOpenMenu}
                    aria-label="Open menu"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-surface hover:text-ink"
                >
                    <Menu size={20} />
                </button>
                <Link href="/" className="bs-brand text-lg">Bluestrike</Link>
            </div>

            <div className="ml-auto flex items-center gap-1">
                <ThemeToggle className="hover:!bg-surface" />

                <div className="relative" ref={bellRef}>
                    <button
                        type="button"
                        onClick={() => setBellOpen((o) => !o)}
                        aria-label="Notifications"
                        className="relative flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                    >
                        <Bell size={18} />
                        {unreadCount > 0 && (
                            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-canvas" />
                        )}
                    </button>

                    <AnimatePresence>
                        {bellOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.14 }}
                                className="absolute right-0 top-full z-50 mt-2 max-h-96 w-80 overflow-y-auto rounded-[0.625rem] bg-surface shadow-pop"
                            >
                                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                                    <p className="text-sm font-semibold text-ink">
                                        Notifications
                                        {unreadCount > 0 && (
                                            <span className="bs-badge ml-2 bg-surface-muted text-ink-soft">{unreadCount}</span>
                                        )}
                                    </p>
                                    {unreadCount > 0 && (
                                        <button
                                            type="button"
                                            onClick={markAllRead}
                                            className="flex items-center gap-1 text-xs font-medium text-ink hover:underline"
                                        >
                                            <Check size={12} /> Mark all read
                                        </button>
                                    )}
                                </div>

                                {notifications.length === 0 ? (
                                    <div className="px-4 py-10 text-center">
                                        <Bell size={22} className="mx-auto mb-2 text-ink-muted/60" />
                                        <p className="text-sm text-ink-muted">No notifications yet</p>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-line">
                                        {notifications.map((n) => (
                                            <div
                                                key={n.id}
                                                className={`px-4 py-3 transition-colors hover:bg-surface-muted ${!n.read_at ? 'bg-surface-muted/60' : ''}`}
                                            >
                                                <div className="flex items-start gap-2">
                                                    {!n.read_at && <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-navy dark:bg-slate-200" />}
                                                    <div className="min-w-0 flex-1">
                                                        <p className="line-clamp-2 text-[0.8rem] text-ink">
                                                            {n.data?.message ?? 'New notification'}
                                                        </p>
                                                        <p className="mt-0.5 text-[11px] text-ink-muted">{timeAgo(n.created_at)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
