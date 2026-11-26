import { Link } from '@inertiajs/react';
import { DollarSign, CheckCircle, Clock, AlertTriangle, XCircle } from 'lucide-react';

// Soft semantic tones; the icon chip stays neutral and the label carries the colour.
const STATUS_CONFIG = {
    pending:     { icon: <Clock size={14} />, color: 'text-amber-700 dark:text-amber-300', label: 'submitted' },
    triaged:     { icon: <AlertTriangle size={14} />, color: 'text-blue-700 dark:text-blue-300', label: 'triaged' },
    accepted:    { icon: <CheckCircle size={14} />, color: 'text-emerald-700 dark:text-emerald-300', label: 'accepted' },
    resolved:    { icon: <CheckCircle size={14} />, color: 'text-emerald-700 dark:text-emerald-300', label: 'resolved' },
    rejected:    { icon: <XCircle size={14} />, color: 'text-red-700 dark:text-red-300', label: 'rejected' },
    bounty:      { icon: <DollarSign size={14} />, color: 'text-emerald-700 dark:text-emerald-300', label: 'bounty awarded' },
};

const SEVERITY_DOT = {
    critical:      'bg-red-500',
    high:          'bg-orange-500',
    medium:        'bg-amber-500',
    low:           'bg-blue-500',
    informational: 'bg-slate-400',
};

function timeAgo(dateStr) {
    if (!dateStr) return '';
    const diff = Date.now() - new Date(dateStr).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}

export default function ActivityFeed({ activities = [], title = 'Activity Feed', viewAllHref }) {
    if (!activities || activities.length === 0) {
        return (
            <div className="bs-card overflow-hidden">
                <div className="bs-card-header">
                    <h2 className="bs-card-title">{title}</h2>
                </div>
                <p className="px-6 py-8 text-center text-sm text-ink-muted">No recent activity.</p>
            </div>
        );
    }

    return (
        <div className="bs-card overflow-hidden">
            <div className="bs-card-header">
                <h2 className="bs-card-title">{title}</h2>
                {viewAllHref && (
                    <Link href={viewAllHref} className="text-sm font-medium text-ink hover:underline">View all</Link>
                )}
            </div>

            <div className="relative px-6 py-5">
                {/* Vertical line */}
                <div className="absolute bottom-7 left-[2.5rem] top-7 w-px bg-line" />

                <div className="space-y-4">
                    {activities.map((item, i) => {
                        const type   = item.type || 'pending';
                        const config = STATUS_CONFIG[type] || STATUS_CONFIG.pending;
                        const sev    = item.severity ?? null;

                        return (
                            <div key={i} className="flex items-start gap-4">
                                {/* Icon */}
                                <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink-muted ring-4 ring-surface">
                                    {config.icon}
                                </div>

                                {/* Content */}
                                <div className="min-w-0 flex-1 pt-1">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="line-clamp-1 text-sm font-medium text-ink">
                                                {item.href ? (
                                                    <Link href={item.href} className="hover:underline">
                                                        {item.title}
                                                    </Link>
                                                ) : item.title}
                                            </p>
                                            <p className="mt-0.5 text-xs text-ink-muted">
                                                {item.subtitle && <span>{item.subtitle} · </span>}
                                                <span className={`font-medium ${config.color}`}>{config.label}</span>
                                            </p>
                                        </div>
                                        <div className="flex flex-shrink-0 items-center gap-2">
                                            {sev && (
                                                <span className={`h-2 w-2 rounded-full ${SEVERITY_DOT[sev] || 'bg-slate-400'}`} title={sev} />
                                            )}
                                            <span className="whitespace-nowrap text-xs text-ink-muted">{timeAgo(item.date)}</span>
                                        </div>
                                    </div>
                                    {item.amount && (
                                        <p className="mt-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                                            +₦{Number(item.amount).toLocaleString()}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
