import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import { ArrowLeft, Send, DollarSign, Clock } from 'lucide-react';

function initials(name) {
    return (name || '?').split(' ').filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase();
}

function Section({ title, children }) {
    return (
        <div className="bs-card overflow-hidden">
            <div className="bs-card-header"><h3 className="bs-card-title">{title}</h3></div>
            <div className="px-6 py-5">{children}</div>
        </div>
    );
}

export default function ShowSubmission({ report }) {
    const { data, setData, post, processing, reset } = useForm({ message: '' });

    const submit = (e) => {
        e.preventDefault();
        post(`/researcher/submissions/${report.id}/comments`, { onSuccess: () => reset() });
    };

    const program = report.program;
    const bountyRanges = [
        { label: 'Critical', value: program?.critical_bounty_range },
        { label: 'High', value: program?.high_bounty_range },
        { label: 'Medium', value: program?.medium_bounty_range },
        { label: 'Low', value: program?.low_bounty_range },
    ].filter(r => r.value);

    return (
        <>
            <Head title={report.title} />
            <DashboardLayout
                title={report.title}
                subtitle={
                    <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} /> Submitted {new Date(report.created_at).toLocaleString()}
                    </span>
                }
                actions={
                    <Link href="/researcher/submissions" className="bs-btn-secondary">
                        <ArrowLeft size={16} /> Back to Submissions
                    </Link>
                }
            >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="space-y-6 lg:col-span-2">
                        {/* Header */}
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header">
                                <h2 className="bs-card-title">Overview</h2>
                                <div className="flex flex-shrink-0 gap-2">
                                    <SeverityBadge severity={report.severity} />
                                    <StatusBadge status={report.status} />
                                </div>
                            </div>
                            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 px-6 py-5 text-sm">
                                <div>
                                    <dt className="text-ink-muted">Program</dt>
                                    <dd className="mt-0.5 font-medium text-ink">{program?.title}</dd>
                                </div>
                                <div>
                                    <dt className="text-ink-muted">Asset</dt>
                                    <dd className="mt-0.5 break-all font-medium text-ink">{report.asset}</dd>
                                </div>
                                <div>
                                    <dt className="text-ink-muted">Weakness</dt>
                                    <dd className="mt-0.5 font-medium text-ink">{report.weakness}</dd>
                                </div>
                                {report.cvss_score && (
                                    <div>
                                        <dt className="text-ink-muted">CVSS Score</dt>
                                        <dd className="mt-0.5 font-medium tabular-nums text-ink">{report.cvss_score}</dd>
                                    </div>
                                )}
                            </dl>
                        </div>

                        {/* Description */}
                        <Section title="Description">
                            <p className="whitespace-pre-wrap text-sm text-ink-soft">{report.description}</p>
                        </Section>

                        {report.steps_to_reproduce && (
                            <Section title="Steps to Reproduce">
                                <p className="whitespace-pre-wrap text-sm text-ink-soft">{report.steps_to_reproduce}</p>
                            </Section>
                        )}

                        {report.proof_of_concept && (
                            <Section title="Proof of Concept">
                                <pre className="overflow-x-auto rounded-lg bg-surface-muted p-3 text-sm text-ink-soft">{report.proof_of_concept}</pre>
                            </Section>
                        )}

                        <Section title="Impact">
                            <p className="whitespace-pre-wrap text-sm text-ink-soft">{report.impact}</p>
                        </Section>

                        {/* Comments */}
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header">
                                <h3 className="bs-card-title">Comments ({report.comments?.length || 0})</h3>
                            </div>
                            <div className="max-h-80 divide-y divide-line overflow-y-auto">
                                {report.comments?.length === 0 && (
                                    <p className="py-6 text-center text-sm text-ink-muted">No comments yet.</p>
                                )}
                                {report.comments?.map(c => (
                                    <div key={c.id} className="flex gap-3 px-6 py-3.5">
                                        <span className="bs-avatar h-8 w-8 text-[0.7rem]">{initials(c.user?.name)}</span>
                                        <div className="min-w-0">
                                            <div className="mb-1 flex flex-wrap items-center gap-2">
                                                <span className="text-sm font-medium text-ink">{c.user?.name}</span>
                                                <span className="text-xs text-ink-muted">{new Date(c.created_at).toLocaleString()}</span>
                                            </div>
                                            <p className="whitespace-pre-wrap text-sm text-ink-soft">{c.message}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <form onSubmit={submit} className="flex items-end gap-2 border-t border-line px-6 py-4">
                                <textarea className="bs-input flex-1" rows={2} value={data.message} onChange={e => setData('message', e.target.value)} placeholder="Add a comment..." />
                                <button type="submit" disabled={processing || !data.message} className="bs-btn-primary px-3">
                                    <Send size={16} />
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Bounty Status */}
                        {report.bounty ? (
                            <div className="bs-card px-6 py-5">
                                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                                    <DollarSign size={16} />
                                    <span className="text-[0.95rem] font-medium">Bounty Awarded!</span>
                                </div>
                                <p className="mt-1.5 text-[1.9rem] font-semibold leading-tight tracking-display tabular-nums text-ink">₦{Number(report.bounty.amount).toLocaleString()}</p>
                                <div className="mt-2"><StatusBadge status={report.bounty.status} /></div>
                            </div>
                        ) : (
                            <div className="bs-card px-6 py-5">
                                <p className="text-sm text-ink-muted">No bounty awarded yet.</p>
                            </div>
                        )}

                        {/* Program Bounty Ranges */}
                        {bountyRanges.length > 0 && (
                            <div className="bs-card overflow-hidden">
                                <div className="bs-card-header"><h3 className="bs-card-title">Program Rewards</h3></div>
                                <div className="divide-y divide-line text-sm">
                                    {bountyRanges.map(r => (
                                        <div key={r.label} className="flex justify-between px-6 py-3">
                                            <span className="text-ink-muted">{r.label}</span>
                                            <span className="font-medium tabular-nums text-ink">₦{r.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Timeline */}
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header"><h3 className="bs-card-title">Timeline</h3></div>
                            <div className="space-y-4 px-6 py-5 text-sm">
                                <div className="flex items-start gap-3">
                                    <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-ink-muted" />
                                    <div>
                                        <p className="font-medium text-ink">Submitted</p>
                                        <p className="text-xs text-ink-muted">{new Date(report.created_at).toLocaleString()}</p>
                                    </div>
                                </div>
                                {report.triaged_at && (
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500" />
                                        <div>
                                            <p className="font-medium text-ink">Triaged</p>
                                            <p className="text-xs text-ink-muted">{new Date(report.triaged_at).toLocaleString()}</p>
                                        </div>
                                    </div>
                                )}
                                {report.resolved_at && (
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-500" />
                                        <div>
                                            <p className="font-medium text-ink">Resolved</p>
                                            <p className="text-xs text-ink-muted">{new Date(report.resolved_at).toLocaleString()}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
