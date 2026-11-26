import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import StatusBadge from '@/Components/StatusBadge';
import SeverityBadge from '@/Components/SeverityBadge';
import { ArrowLeft, Shield, FileText } from 'lucide-react';

export default function AnalystShowProgram({ program, reportStats }) {
    return (
        <>
            <Head title={program.title} />
            <DashboardLayout
                title={program.title}
                subtitle={
                    <span className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={program.type} />
                        <span className="text-sm text-ink-muted">{program.organization?.name}</span>
                    </span>
                }
                actions={
                    <Link href="/analyst/programs" className="bs-btn-secondary">
                        <ArrowLeft size={16} /> Back to Programs
                    </Link>
                }
            >
                <div className="bs-card mb-6 flex items-start gap-4 p-6">
                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-surface-muted">
                        <Shield size={24} className="text-ink-muted" />
                    </div>
                    <p className="text-sm leading-relaxed text-ink-soft">{program.description}</p>
                </div>

                {/* Stats */}
                <div className="bs-kpis mb-6 grid-cols-2 lg:grid-cols-4">
                    {[
                        { label: 'Total', value: reportStats.total },
                        { label: 'Pending', value: reportStats.pending },
                        { label: 'Triaged', value: reportStats.triaged },
                        { label: 'Resolved', value: reportStats.resolved },
                    ].map((s, i) => (
                        <div key={i} className="bs-kpi">
                            <p className="bs-kpi-label">{s.label}</p>
                            <p className="bs-kpi-value">{s.value}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="space-y-6 lg:col-span-2">
                        <div className="bs-card p-6">
                            <h2 className="bs-card-title mb-3">In Scope</h2>
                            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-soft">{program.in_scope}</pre>
                        </div>
                        <div className="bs-card p-6">
                            <h2 className="bs-card-title mb-3">Out of Scope</h2>
                            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-soft">{program.out_of_scope}</pre>
                        </div>

                        {/* Recent Reports */}
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Recent Reports</h2>
                                <Link href={`/analyst/reports?program_id=${program.id}`} className="text-sm font-medium text-ink hover:underline">View all</Link>
                            </div>
                            {program.reports?.length === 0 ? (
                                <p className="px-6 py-8 text-center text-sm text-ink-muted">No reports yet.</p>
                            ) : (
                                <div className="divide-y divide-line">
                                    {program.reports?.map(r => (
                                        <Link key={r.id} href={`/analyst/reports/${r.id}`} className="flex items-center justify-between gap-3 px-6 py-3.5 transition-colors hover:bg-surface-muted/60">
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium text-ink">{r.title}</p>
                                                <p className="mt-0.5 text-xs text-ink-muted">{r.researcher?.first_name} {r.researcher?.last_name}</p>
                                            </div>
                                            <div className="flex flex-shrink-0 gap-2">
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
                        <div className="bs-card p-6">
                            <h2 className="bs-card-title mb-3">Details</h2>
                            <div className="space-y-2.5 text-sm">
                                {program.response_sla && <div className="flex justify-between"><span className="text-ink-muted">SLA</span><span className="text-ink">{program.response_sla}</span></div>}
                                <div className="flex justify-between"><span className="text-ink-muted">Visibility</span><span className="text-ink">{program.is_public ? 'Public' : 'Private'}</span></div>
                                <div className="flex justify-between"><span className="text-ink-muted">Currency</span><span className="text-ink">{program.currency || 'NGN'}</span></div>
                            </div>
                        </div>
                        <Link href={`/analyst/reports?program_id=${program.id}`} className="bs-btn-primary w-full">
                            <FileText size={16} /> View Reports
                        </Link>
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
