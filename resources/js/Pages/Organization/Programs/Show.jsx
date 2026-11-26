import { Head, Link, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import StatusBadge from '@/Components/StatusBadge';
import SeverityBadge from '@/Components/SeverityBadge';
import { ArrowLeft, Edit, Trash2, Shield, FileText, ToggleLeft, ToggleRight, Globe, Lock } from 'lucide-react';

export default function ShowProgram({ program, reportStats }) {
    const toggleStatus = () => {
        router.patch(`/org/programs/${program.id}/toggle`);
    };

    const deleteProgram = () => {
        if (confirm('Are you sure you want to delete this program? This cannot be undone.')) {
            router.delete(`/org/programs/${program.id}`);
        }
    };

    const bountyRanges = [
        { label: 'Critical', value: program.critical_bounty_range, color: 'text-red-700 dark:text-red-400' },
        { label: 'High', value: program.high_bounty_range, color: 'text-orange-700 dark:text-orange-400' },
        { label: 'Medium', value: program.medium_bounty_range, color: 'text-amber-700 dark:text-amber-400' },
        { label: 'Low', value: program.low_bounty_range, color: 'text-blue-700 dark:text-blue-400' },
        { label: 'Informational', value: program.informational_bounty_range, color: 'text-ink-soft' },
    ].filter(r => r.value);

    return (
        <>
            <Head title={program.title} />
            <DashboardLayout
                title={program.title}
                subtitle={
                    <span className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={program.type} />
                        <span className={`bs-badge ${program.is_active ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300' : 'bg-surface-muted text-ink-muted'}`}>
                            {program.is_active ? 'Active' : 'Paused'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm text-ink-muted">
                            {program.is_public ? <><Globe size={14} /> Public</> : <><Lock size={14} /> Private</>}
                        </span>
                    </span>
                }
                actions={
                    <>
                        <Link href="/org/security/bug-bounty" className="bs-btn-ghost">
                            <ArrowLeft size={16} /> Back to Programs
                        </Link>
                        <button onClick={toggleStatus} className="bs-btn-secondary" title={program.is_active ? 'Pause' : 'Activate'}>
                            {program.is_active ? <ToggleRight size={18} className="text-emerald-600 dark:text-emerald-400" /> : <ToggleLeft size={18} className="text-ink-muted" />}
                        </button>
                        <Link href={`/org/programs/${program.id}/edit`} className="bs-btn-secondary" title="Edit">
                            <Edit size={18} />
                        </Link>
                        <button onClick={deleteProgram} className="bs-btn-secondary text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-400/10" title="Delete">
                            <Trash2 size={18} />
                        </button>
                    </>
                }
            >
                {/* Overview */}
                <div className="bs-card mb-6 flex items-start gap-4 p-6">
                    {program.logo_path ? (
                        <img src={`/storage/${program.logo_path}`} alt={program.title} className="h-14 w-14 flex-shrink-0 rounded-xl object-cover" />
                    ) : (
                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-surface-muted">
                            <Shield size={24} className="text-ink-muted" />
                        </div>
                    )}
                    <p className="text-sm leading-relaxed text-ink-soft">{program.description}</p>
                </div>

                {/* Stats */}
                <div className="bs-kpis mb-6 grid-cols-2 lg:grid-cols-4">
                    {[
                        { label: 'Total Reports', value: reportStats.total },
                        { label: 'Pending', value: reportStats.pending },
                        { label: 'Resolved', value: reportStats.resolved },
                        { label: 'Total Paid (NGN)', value: `₦${Number(program.total_bounties_paid || 0).toLocaleString()}` },
                    ].map((s, i) => (
                        <div key={i} className="bs-kpi">
                            <p className="bs-kpi-label">{s.label}</p>
                            <p className="bs-kpi-value">{s.value}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Scope & Policy */}
                    <div className="space-y-6 lg:col-span-2">
                        <div className="bs-card p-6">
                            <h2 className="bs-card-title mb-3">In Scope</h2>
                            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-soft">{program.in_scope}</pre>
                        </div>
                        <div className="bs-card p-6">
                            <h2 className="bs-card-title mb-3">Out of Scope</h2>
                            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-soft">{program.out_of_scope}</pre>
                        </div>
                        {program.policy && (
                            <div className="bs-card p-6">
                                <h2 className="bs-card-title mb-3">Program Policy</h2>
                                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-soft">{program.policy}</pre>
                            </div>
                        )}

                        {/* Recent Reports */}
                        <div className="bs-card">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Recent Reports</h2>
                                <Link href={`/org/reports?program_id=${program.id}`} className="text-sm font-medium text-ink hover:underline">View all</Link>
                            </div>
                            {program.reports?.length === 0 ? (
                                <p className="px-6 py-8 text-center text-sm text-ink-muted">No reports yet</p>
                            ) : (
                                <div className="divide-y divide-line">
                                    {program.reports?.map(r => (
                                        <Link key={r.id} href={`/org/reports/${r.id}`} className="flex items-center justify-between gap-3 px-6 py-3.5 transition-colors hover:bg-surface-muted/60">
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium text-ink">{r.title}</p>
                                                <p className="mt-0.5 text-xs text-ink-muted">{r.researcher?.first_name} {r.researcher?.last_name}</p>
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
                        {bountyRanges.length > 0 && (
                            <div className="bs-card p-6">
                                <h2 className="bs-card-title mb-3">Bounty Ranges (NGN)</h2>
                                <div className="space-y-2.5">
                                    {bountyRanges.map(r => (
                                        <div key={r.label} className="flex justify-between text-sm">
                                            <span className="text-ink-muted">{r.label}</span>
                                            <span className={`font-medium ${r.color}`}>{r.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="bs-card p-6">
                            <h2 className="bs-card-title mb-3">Details</h2>
                            <div className="space-y-2.5 text-sm">
                                {program.response_sla && (
                                    <div className="flex justify-between">
                                        <span className="text-ink-muted">SLA</span>
                                        <span className="text-ink">{program.response_sla}</span>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <span className="text-ink-muted">Currency</span>
                                    <span className="text-ink">{program.currency || 'NGN'}</span>
                                </div>
                            </div>
                        </div>

                        <Link
                            href={`/org/reports?program_id=${program.id}`}
                            className="bs-btn-primary w-full"
                        >
                            <FileText size={16} /> View All Reports
                        </Link>
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
