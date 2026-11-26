import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import ActivityFeed from '@/Components/ActivityFeed';
import { FileText, Plus, AlertCircle, Bug, ClipboardList, Settings, Building2, User, ChevronRight } from 'lucide-react';

function Kpi({ title, value, href, tone }) {
    const inner = (
        <>
            <p className="bs-kpi-label">{title}</p>
            <p className={`bs-kpi-value ${tone || ''}`}>{value}</p>
        </>
    );
    return href ? (
        <Link href={href} className="bs-kpi block transition-colors hover:bg-surface-muted/60">{inner}</Link>
    ) : (
        <div className="bs-kpi">{inner}</div>
    );
}

function toActivities(reports) {
    return (reports || []).map(r => ({
        type: r.status,
        title: r.title,
        subtitle: r.program?.title,
        severity: r.severity,
        date: r.created_at,
        href: `/org/reports/${r.id}`,
    }));
}

export default function OrganizationDashboard({ stats, recentReports, hasOrg }) {
    return (
        <>
            <Head title="Organization Dashboard" />
            <DashboardLayout
                title="Dashboard"
                actions={
                    <Link href="/org/programs/create" className="bs-btn-primary">
                        <Plus size={16} /> New Program
                    </Link>
                }
            >
                {!hasOrg && (
                    <div className="mb-6 flex items-start gap-3 rounded-card bg-amber-50 p-4 shadow-card dark:bg-amber-400/10">
                        <AlertCircle size={20} className="mt-0.5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
                        <div>
                            <p className="font-medium text-amber-800 dark:text-amber-300">Complete your organization profile</p>
                            <p className="mt-0.5 text-sm text-amber-700 dark:text-amber-400">Set up your organization to start creating bug bounty programs.</p>
                        </div>
                    </div>
                )}

                {/* Stats strip */}
                <div className="bs-kpis mb-6 grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
                    <Kpi title="Total Programs" value={stats.total_programs} href="/org/programs" />
                    <Kpi title="Active Programs" value={stats.active_programs} />
                    <Kpi title="Total Reports" value={stats.total_reports} href="/org/reports" />
                    <Kpi title="Pending Triage" value={stats.pending_reports} href="/org/reports?status=pending" tone={stats.pending_reports > 0 ? '!text-amber-700 dark:!text-amber-400' : ''} />
                    <Kpi title="Resolved" value={stats.resolved_reports} href="/org/reports?status=resolved" />
                    <Kpi title="Bounties Paid" value={`₦${Number(stats.total_bounties_paid || 0).toLocaleString()}`} />
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Recent Reports */}
                    <div className="lg:col-span-2">
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Recent Reports</h2>
                                <Link href="/org/reports" className="text-sm font-medium text-ink hover:underline">View all</Link>
                            </div>
                            {(!recentReports || recentReports.length === 0) ? (
                                <div className="px-6 py-12 text-center">
                                    <FileText size={28} className="mx-auto mb-3 text-ink-muted" />
                                    <p className="text-sm text-ink-muted">No reports yet. Create a program to start receiving reports.</p>
                                    <Link href="/org/programs/create" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink hover:underline">
                                        <Plus size={14} /> Create your first program
                                    </Link>
                                </div>
                            ) : (
                                <div className="divide-y divide-line">
                                    {recentReports.map(r => (
                                        <Link key={r.id} href={`/org/reports/${r.id}`} className="flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-surface-muted/60">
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

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Quick Actions</h2>
                            </div>
                            <div className="p-2">
                                {[
                                    { label: 'Create Bug Bounty Program', href: '/org/programs/create', icon: Bug },
                                    { label: 'View Incoming Reports', href: '/org/reports', icon: ClipboardList },
                                    { label: 'Manage Programs', href: '/org/programs', icon: Settings },
                                    { label: 'Organization Setup', href: '/org/onboarding', icon: Building2 },
                                    { label: 'Update Profile', href: '/profile', icon: User },
                                ].map(a => (
                                    <Link key={a.href} href={a.href} className="group flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink">
                                        <a.icon size={16} className="flex-shrink-0 text-ink-muted" />
                                        <span className="flex-1">{a.label}</span>
                                        <ChevronRight size={14} className="text-ink-muted opacity-0 transition-opacity group-hover:opacity-100" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Report Status Breakdown */}
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Report Status</h2>
                            </div>
                            <div className="space-y-3 px-6 py-5">
                                {[
                                    { label: 'Pending', value: stats.pending_reports, color: 'bg-amber-400' },
                                    { label: 'Triaged', value: stats.triaged_reports, color: 'bg-blue-400' },
                                    { label: 'Resolved', value: stats.resolved_reports, color: 'bg-emerald-400' },
                                ].map(s => (
                                    <div key={s.label} className="flex items-center gap-3">
                                        <div className={`h-2 w-2 rounded-full ${s.color}`} />
                                        <span className="flex-1 text-sm text-ink-soft">{s.label}</span>
                                        <span className="text-sm font-medium tabular-nums text-ink">{s.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <ActivityFeed
                            title="Activity Feed"
                            activities={toActivities(recentReports)}
                            viewAllHref="/org/reports"
                        />
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
