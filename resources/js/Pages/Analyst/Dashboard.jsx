import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import { Clock, Shield, ClipboardList, Hourglass, User, ChevronRight } from 'lucide-react';

function Kpi({ title, value, tone }) {
    return (
        <div className="bs-kpi">
            <p className="bs-kpi-label">{title}</p>
            <p className={`bs-kpi-value ${tone || ''}`}>{value}</p>
        </div>
    );
}

export default function AnalystDashboard({ stats, recentReports }) {
    return (
        <>
            <Head title="Analyst Dashboard" />
            <DashboardLayout
                title="Analyst Dashboard"
                actions={
                    <Link href="/analyst/reports?status=pending" className="bs-btn-primary">
                        <Clock size={16} /> Review Pending
                    </Link>
                }
            >
                <div className="bs-kpis mb-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    <Kpi title="Active Programs" value={stats?.total_programs ?? 0} />
                    <Kpi title="Total Reports" value={stats?.total_reports ?? 0} />
                    <Kpi title="Pending" value={stats?.pending_reports ?? 0} tone={(stats?.pending_reports ?? 0) > 0 ? '!text-amber-700 dark:!text-amber-400' : ''} />
                    <Kpi title="Triaged" value={stats?.triaged_reports ?? 0} />
                    <Kpi title="Resolved" value={stats?.resolved_reports ?? 0} />
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Recent Reports</h2>
                                <Link href="/analyst/reports" className="text-sm font-medium text-ink hover:underline">View all</Link>
                            </div>
                            {(!recentReports || recentReports.length === 0) ? (
                                <p className="px-6 py-10 text-center text-sm text-ink-muted">No reports yet.</p>
                            ) : (
                                <div className="divide-y divide-line">
                                    {recentReports.map(r => (
                                        <Link key={r.id} href={`/analyst/reports/${r.id}`} className="flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-surface-muted/60">
                                            <div className="mr-3 min-w-0 flex-1">
                                                <p className="truncate text-sm font-medium text-ink">{r.title}</p>
                                                <p className="mt-0.5 text-xs text-ink-muted">{r.program?.title} · {r.researcher?.first_name} {r.researcher?.last_name}</p>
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

                    <div className="space-y-6">
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Quick Links</h2>
                            </div>
                            <div className="p-2">
                                {[
                                    { label: 'All Programs', href: '/analyst/programs', icon: Shield },
                                    { label: 'All Reports', href: '/analyst/reports', icon: ClipboardList },
                                    { label: 'Pending Reports', href: '/analyst/reports?status=pending', icon: Hourglass },
                                    { label: 'My Profile', href: '/profile', icon: User },
                                ].map(a => (
                                    <Link key={a.href} href={a.href} className="group flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink">
                                        <a.icon size={16} className="flex-shrink-0 text-ink-muted" />
                                        <span className="flex-1">{a.label}</span>
                                        <ChevronRight size={14} className="text-ink-muted opacity-0 transition-opacity group-hover:opacity-100" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {(stats?.pending_reports ?? 0) > 0 && (
                            <div className="rounded-card bg-amber-50 p-6 shadow-card dark:bg-amber-400/10">
                                <div className="mb-2 flex items-center gap-2 text-amber-700 dark:text-amber-300">
                                    <Clock size={18} />
                                    <span className="font-semibold">Needs Review</span>
                                </div>
                                <p className="text-[1.9rem] font-semibold leading-tight tracking-display tabular-nums text-amber-800 dark:text-amber-200">{stats.pending_reports}</p>
                                <p className="text-sm text-amber-700 dark:text-amber-400">pending reports</p>
                                <Link href="/analyst/reports?status=pending" className="bs-btn-primary mt-4 w-full">
                                    Review Now
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
