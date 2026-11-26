import { CheckCircle, Circle } from 'lucide-react';
import { router } from '@inertiajs/react';

export default function NotificationCard({ notification }) {
    const { id, data, read_at, created_at } = notification;

    const markAsRead = () => {
        router.post(route('notifications.read', { id }), {}, {
            preserveScroll: true,
            only: ['auth'], 
        });
    };

    return (
        <div className="relative space-y-2 rounded-card bg-surface-muted p-4 text-ink transition-colors duration-300">
            <div className="flex justify-between">
                <span className="text-sm">
                    {read_at ? (
                        <span className="text-ink-muted">Read</span>
                    ) : (
                        <span className="text-red-600 dark:text-red-500 flex items-center">
                            <Circle className="w-2 h-2 mr-1" />
                        </span>
                    )}
                </span>
                {!read_at && (
                    <button
                        onClick={markAsRead}
                        className="text-sm font-medium text-ink hover:underline"
                    >
                        Mark as read
                    </button>
                )}
            </div>
            <p className="text-base font-semibold">{data?.title || 'Notification'}</p>
            <p className="text-sm text-ink-soft">{data?.body || 'No details available.'}</p>

            <p className="text-xs text-ink-muted">{new Date(created_at).toLocaleString()}</p>
        </div>
    );
}
