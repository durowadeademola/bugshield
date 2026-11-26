import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';

// Medal tint for the top three rank numbers; everything else stays neutral.
const RANK_COLORS = ['text-amber-600 dark:text-amber-400', 'text-slate-500 dark:text-slate-400', 'text-orange-700 dark:text-orange-400'];

function initials(r) {
    return `${(r.first_name || '').charAt(0)}${(r.last_name || '').charAt(0)}`.toUpperCase() || '?';
}

function Avatar({ r, className = '' }) {
    return r.image_path ? (
        <img src={`/storage/${r.image_path}`} className={`bs-avatar object-cover ${className}`} alt="" />
    ) : (
        <span className={`bs-avatar ${className}`}>{initials(r)}</span>
    );
}

export default function Leaderboards({ researchers, currentResearcherId }) {
    const top3 = researchers.slice(0, 3);
    const rest = researchers.slice(3);

    return (
        <>
            <Head title="Leaderboards" />
            <DashboardLayout
                title="Researcher Leaderboard"
                subtitle="Top security researchers on Bluestrike"
            >
                {/* Top 3 Podium */}
                {top3.length > 0 && (
                    <div className="bs-card mb-6 px-6 pt-8">
                        <div className="flex items-end justify-center gap-4 sm:gap-8">
                            {[top3[1], top3[0], top3[2]].filter(Boolean).map((r, i) => {
                                const actualRank = r === top3[0] ? 1 : r === top3[1] ? 2 : 3;
                                const heights = { 1: 'h-28', 2: 'h-20', 3: 'h-16' };
                                const isMe = r.id === currentResearcherId;
                                return (
                                    <div key={r.id} className="flex w-28 flex-col items-center text-center sm:w-36">
                                        <Avatar r={r} className={`mb-2 !h-14 !w-14 text-base ${isMe ? 'ring-2 ring-navy ring-offset-2 ring-offset-surface dark:ring-slate-200' : ''}`} />
                                        <p className="line-clamp-1 font-medium text-ink">{r.first_name} {r.last_name}</p>
                                        <p className="text-sm text-ink-muted">{r.country}</p>
                                        <p className="mt-0.5 text-sm font-semibold tabular-nums text-ink">{r.reputation_points} pts</p>
                                        <div className={`${heights[actualRank]} mt-3 flex w-full items-end justify-center rounded-t-lg pb-3 ${actualRank === 1 ? 'bg-navy text-white dark:bg-slate-100 dark:text-slate-900' : 'bg-surface-muted text-ink-soft'}`}>
                                            <span className="text-xl font-semibold tracking-display">#{actualRank}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Full Leaderboard Table */}
                <div className="bs-card overflow-hidden">
                    <div className="bs-card-header">
                        <h2 className="bs-card-title">All Rankings</h2>
                        <span className="text-sm text-ink-muted">{researchers.length} researchers</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="bs-table">
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Researcher</th>
                                    <th>Country</th>
                                    <th className="!text-right">Reports</th>
                                    <th className="!text-right">Resolved</th>
                                    <th className="!text-right">Earnings</th>
                                    <th className="!text-right">Points</th>
                                </tr>
                            </thead>
                            <tbody>
                                {researchers.map((r, i) => {
                                    const isMe = r.id === currentResearcherId;
                                    const rank = i + 1;
                                    return (
                                        <tr key={r.id} className={isMe ? 'bg-surface-muted' : ''}>
                                            <td>
                                                <span className={`font-semibold tabular-nums ${rank <= 3 ? RANK_COLORS[rank - 1] : 'text-ink-muted'}`}>
                                                    #{rank}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="flex items-center gap-3">
                                                    <Avatar r={r} />
                                                    <div className="min-w-0">
                                                        <p className="truncate font-medium text-ink">
                                                            {r.first_name} {r.last_name}
                                                            {isMe && <span className="bs-badge ml-2 bg-navy text-white dark:bg-slate-100 dark:text-slate-900">You</span>}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="!text-ink-muted">{r.country || '—'}</td>
                                            <td className="text-right tabular-nums">{r.reports_submitted}</td>
                                            <td className="text-right tabular-nums">{r.reports_resolved}</td>
                                            <td className="text-right font-medium tabular-nums">₦{Number(r.total_earnings || 0).toLocaleString()}</td>
                                            <td className="text-right font-semibold tabular-nums">{r.reputation_points}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
