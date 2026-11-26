import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import ActivityFeed from '@/Components/ActivityFeed';
import { FileText, Trophy, AlertCircle, Search, ClipboardList, Wallet, User, ChevronRight } from 'lucide-react';

function Kpi({ title, value }) {
    return (
        <div className="bs-kpi">
            <p className="bs-kpi-label">{title}</p>
            <p className="bs-kpi-value">{value}</p>
        </div>
    );
}

function toActivities(submissions) {
    return (submissions || []).map(r => ({
        type: r.status,
        title: r.title,
        subtitle: r.program?.title,
        severity: r.severity,
        date: r.created_at,
        href: `/researcher/submissions/${r.id}`,
    }));
}

export default function ResearcherDashboard({ stats, recentSubmissions, hasProfile }) {
    return (
        <>
            <Head title="Researcher Dashboard" />
            <DashboardLayout
                title="Dashboard"
                actions={
                    <Link href="/researcher/programs" className="bs-btn-primary">
                        Browse Programs
                    </Link>
                }
            >
                {!hasProfile && (
                    <div className="mb-6 flex items-start gap-3 rounded-card bg-amber-50 p-4 shadow-[0_0_0_1px_rgb(253_230_138)] dark:bg-amber-400/10 dark:shadow-[0_0_0_1px_rgb(251_191_36/0.2)]">
                        <AlertCircle size={20} className="mt-0.5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
                        <div>
                            <p className="font-medium text-amber-800 dark:text-amber-300">Complete your researcher profile</p>
                            <p className="mt-0.5 text-sm text-amber-700 dark:text-amber-400">Set up your profile to start submitting vulnerability reports.</p>
                        </div>
                    </div>
                )}

                {/* Stats */}
                <div className="bs-kpis mb-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                    <Kpi title="Submissions" value={stats.total_submissions} />
                    <Kpi title="Pending" value={stats.pending_reports} />
                    <Kpi title="Triaged" value={stats.triaged_reports} />
                    <Kpi title="Resolved" value={stats.resolved_reports} />
                    <Kpi title="Total Earned" value={`₦${Number(stats.total_earned || 0).toLocaleString()}`} />
                    <Kpi title="Reputation" value={stats.reputation_points || 0} />
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Recent Submissions */}
                    <div className="lg:col-span-2">
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Recent Submissions</h2>
                                <Link href="/researcher/submissions" className="text-sm font-medium text-ink hover:underline">View all</Link>
                            </div>
                            {(!recentSubmissions || recentSubmissions.length === 0) ? (
                                <div className="px-6 py-12 text-center">
                                    <FileText size={28} className="mx-auto mb-3 text-ink-muted" />
                                    <p className="mb-4 text-sm text-ink-muted">No submissions yet. Browse programs to get started.</p>
                                    <Link href="/researcher/programs" className="bs-btn-primary">
                                        Browse Programs
                                    </Link>
                                </div>
                            ) : (
                                <div className="divide-y divide-line">
                                    {recentSubmissions.map(r => (
                                        <Link key={r.id} href={`/researcher/submissions/${r.id}`} className="flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-surface-muted/60">
                                            <div className="mr-3 min-w-0 flex-1">
                                                <p className="truncate font-medium text-ink">{r.title}</p>
                                                <p className="text-sm text-ink-muted">{r.program?.title}</p>
                                            </div>
                                            <div className="flex flex-shrink-0 items-center gap-2">
                                                <SeverityBadge severity={r.severity} />
                                                <StatusBadge status={r.status} />
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Quick Links</h2>
                            </div>
                            <div className="divide-y divide-line">
                                {[
                                    { label: 'Browse Programs', href: '/researcher/programs', icon: Search },
                                    { label: 'My Submissions', href: '/researcher/submissions', icon: ClipboardList },
                                    { label: 'My Payments', href: '/researcher/payments', icon: Wallet },
                                    { label: 'Leaderboards', href: '/researcher/leaderboards', icon: Trophy },
                                    { label: 'Update Profile', href: '/profile', icon: User },
                                ].map(a => (
                                    <Link key={a.href} href={a.href} className="group flex items-center gap-3 px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-muted/60">
                                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-surface-muted text-ink-muted">
                                            <a.icon size={16} />
                                        </span>
                                        <span className="flex-1">{a.label}</span>
                                        <ChevronRight size={16} className="text-ink-muted transition-transform group-hover:translate-x-0.5" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {stats.rank > 0 && (
                            <div className="bs-card px-6 py-5">
                                <div className="flex items-center gap-2 text-ink-soft">
                                    <Trophy size={16} />
                                    <span className="text-[0.95rem]">Your Rank</span>
                                </div>
                                <p className="mt-1.5 text-[1.9rem] font-semibold leading-tight tracking-display tabular-nums text-ink">#{stats.rank}</p>
                                <Link href="/researcher/leaderboards" className="mt-1 block text-sm font-medium text-ink hover:underline">View Leaderboard</Link>
                            </div>
                        )}

                        <ActivityFeed
                            title="My Activity"
                            activities={toActivities(recentSubmissions)}
                            viewAllHref="/researcher/submissions"
                        />
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
