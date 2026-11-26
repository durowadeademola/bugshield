import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import { ClipboardList, Bug, Lock, User, ChevronRight } from 'lucide-react';

export default function TeamDashboard({ stats, recentReports }) {
    return (
        <>
            <Head title="Team Dashboard" />
            <DashboardLayout title="Team Dashboard">
                <div className="bs-kpis mb-6 grid-cols-2 lg:grid-cols-4">
                    {[
                        { label: 'Total Programs', value: stats?.total_programs ?? 0 },
                        { label: 'Total Reports', value: stats?.total_reports ?? 0 },
                        { label: 'Pending', value: stats?.pending_reports ?? 0 },
                        { label: 'Resolved', value: stats?.resolved_reports ?? 0 },
                    ].map((s, i) => (
                        <div key={i} className="bs-kpi">
                            <p className="bs-kpi-label">{s.label}</p>
                            <p className="bs-kpi-value">{s.value}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Recent Reports</h2>
                                <Link href="/org/reports" className="text-sm font-medium text-ink hover:underline">View all</Link>
                            </div>
                            {(!recentReports || recentReports.length === 0) ? (
                                <p className="px-6 py-10 text-center text-sm text-ink-muted">No reports yet.</p>
                            ) : (
                                <div className="divide-y divide-line">
                                    {recentReports.map(r => (
                                        <Link key={r.id} href={`/org/reports/${r.id}`} className="flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-surface-muted/60">
                                            <div className="mr-3 min-w-0 flex-1">
                                                <p className="truncate text-sm font-medium text-ink">{r.title}</p>
                                                <p className="mt-0.5 text-xs text-ink-muted">{r.program?.title}</p>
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

                    <div>
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Quick Links</h2>
                            </div>
                            <div className="p-2">
                                {[
                                    { label: 'View Reports', href: '/org/reports', icon: ClipboardList },
                                    { label: 'Bug Bounty Programs', href: '/org/security/bug-bounty', icon: Bug },
                                    { label: 'VDP Programs', href: '/org/security/disclosure', icon: Lock },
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
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
