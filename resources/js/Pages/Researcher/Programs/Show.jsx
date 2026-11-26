import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import StatusBadge from '@/Components/StatusBadge';
import { ArrowLeft, Shield, ExternalLink, Send, Globe, Lock } from 'lucide-react';

export default function ShowProgram({ program, hasSubmitted }) {
    const org = program.organization;
    const bountyRanges = [
        { label: 'Critical', value: program.critical_bounty_range, dot: 'bg-red-500' },
        { label: 'High', value: program.high_bounty_range, dot: 'bg-orange-500' },
        { label: 'Medium', value: program.medium_bounty_range, dot: 'bg-amber-500' },
        { label: 'Low', value: program.low_bounty_range, dot: 'bg-blue-500' },
        { label: 'Informational', value: program.informational_bounty_range, dot: 'bg-slate-400' },
    ].filter(r => r.value);

    return (
        <>
            <Head title={program.title} />
            <DashboardLayout
                title={program.title}
                subtitle={
                    <span className="inline-flex items-center gap-1.5">
                        {org?.name}
                        {org?.website && (
                            <a href={org.website} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-ink">
                                <ExternalLink size={13} />
                            </a>
                        )}
                    </span>
                }
                actions={
                    <>
                        <Link href="/researcher/programs" className="bs-btn-secondary">
                            <ArrowLeft size={16} /> Back to Programs
                        </Link>
                        {hasSubmitted ? (
                            <div className="flex flex-col items-end">
                                <span className="bs-btn pointer-events-none bg-surface-muted text-ink-muted">Already Submitted</span>
                            </div>
                        ) : (
                            <Link href={`/researcher/programs/${program.id}/submit`} className="bs-btn-primary">
                                <Send size={16} /> Submit Report
                            </Link>
                        )}
                    </>
                }
            >
                {/* Overview */}
                <div className="bs-card mb-6 p-6">
                    <div className="flex items-center gap-4">
                        {program.logo_path ? (
                            <img src={`/storage/${program.logo_path}`} className="h-14 w-14 rounded-xl object-cover" alt="" />
                        ) : (
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-surface-muted">
                                <Shield size={24} className="text-ink-muted" />
                            </div>
                        )}
                        <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge status={program.type} />
                            <span className="bs-badge bg-surface-muted text-ink-soft">
                                {program.is_public ? <><Globe size={12} /> Public</> : <><Lock size={12} /> Private</>}
                            </span>
                            {hasSubmitted && (
                                <Link href="/researcher/submissions" className="text-sm font-medium text-ink hover:underline">View your submission</Link>
                            )}
                        </div>
                    </div>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{program.description}</p>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="space-y-6 lg:col-span-2">
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header"><h2 className="bs-card-title">In Scope</h2></div>
                            <pre className="whitespace-pre-wrap px-6 py-5 font-sans text-sm text-ink-soft">{program.in_scope}</pre>
                        </div>
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header"><h2 className="bs-card-title">Out of Scope</h2></div>
                            <pre className="whitespace-pre-wrap px-6 py-5 font-sans text-sm text-ink-soft">{program.out_of_scope}</pre>
                        </div>
                        {program.policy && (
                            <div className="bs-card overflow-hidden">
                                <div className="bs-card-header"><h2 className="bs-card-title">Disclosure Policy</h2></div>
                                <pre className="whitespace-pre-wrap px-6 py-5 font-sans text-sm text-ink-soft">{program.policy}</pre>
                            </div>
                        )}
                    </div>

                    <div className="space-y-6">
                        {bountyRanges.length > 0 && (
                            <div className="bs-card overflow-hidden">
                                <div className="bs-card-header"><h2 className="bs-card-title">Rewards (NGN)</h2></div>
                                <div className="divide-y divide-line">
                                    {bountyRanges.map(r => (
                                        <div key={r.label} className="flex items-center justify-between px-6 py-3">
                                            <span className="flex items-center gap-2 text-sm text-ink-soft">
                                                <span className={`h-2 w-2 rounded-full ${r.dot}`} />
                                                {r.label}
                                            </span>
                                            <span className="text-sm font-semibold tabular-nums text-ink">₦{r.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header"><h2 className="bs-card-title">Program Details</h2></div>
                            <div className="divide-y divide-line text-sm">
                                {program.response_sla && (
                                    <div className="flex justify-between px-6 py-3">
                                        <span className="text-ink-muted">Response SLA</span>
                                        <span className="text-ink">{program.response_sla}</span>
                                    </div>
                                )}
                                <div className="flex justify-between px-6 py-3">
                                    <span className="text-ink-muted">Total Reports</span>
                                    <span className="text-ink">{program.total_reports ?? 0}</span>
                                </div>
                                <div className="flex justify-between px-6 py-3">
                                    <span className="text-ink-muted">Currency</span>
                                    <span className="text-ink">{program.currency || 'NGN'}</span>
                                </div>
                            </div>
                        </div>

                        {!hasSubmitted && (
                            <Link
                                href={`/researcher/programs/${program.id}/submit`}
                                className="bs-btn-primary w-full py-3"
                            >
                                <Send size={16} /> Submit a Report
                            </Link>
                        )}
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
