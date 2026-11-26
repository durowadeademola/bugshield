import { Head, Link, useForm, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import { ArrowLeft, Send, DollarSign, User, Clock } from 'lucide-react';
import { useState } from 'react';

const inputCls = 'bs-input';

function TriagePanel({ report }) {
    const { data, setData, patch, processing, errors } = useForm({
        status: report.status,
        triage_notes: report.triage_notes || '',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(`/org/reports/${report.id}/status`);
    };

    return (
        <div className="bs-card p-6">
            <h3 className="bs-card-title mb-4">Triage Report</h3>
            <form onSubmit={submit} className="space-y-3">
                <div>
                    <label className="bs-label">Status</label>
                    <select className={inputCls} value={data.status} onChange={e => setData('status', e.target.value)}>
                        <option value="pending">Pending</option>
                        <option value="triaged">Triaged</option>
                        <option value="resolved">Resolved</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
                <div>
                    <label className="bs-label">Triage Notes</label>
                    <textarea className={inputCls} rows={3} value={data.triage_notes} onChange={e => setData('triage_notes', e.target.value)} placeholder="Internal notes about this report..." />
                </div>
                <button type="submit" disabled={processing} className="bs-btn-primary w-full">
                    {processing ? 'Updating...' : 'Update Status'}
                </button>
            </form>
        </div>
    );
}

function BountyPanel({ report }) {
    const [show, setShow] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        amount: '',
        notes: '',
    });

    if (report.bounty) {
        return (
            <div className="bs-card p-6">
                <h3 className="bs-card-title mb-3">Bounty Awarded</h3>
                <div className="mb-3 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                    <DollarSign size={20} />
                    <span className="text-2xl font-semibold tabular-nums tracking-display">₦{Number(report.bounty.amount).toLocaleString()}</span>
                </div>
                <StatusBadge status={report.bounty.status} />
            </div>
        );
    }

    return (
        <div className="bs-card p-6">
            <h3 className="bs-card-title mb-3">Award Bounty</h3>
            {!show ? (
                <button onClick={() => setShow(true)} className="bs-btn-secondary w-full">
                    + Award Bounty
                </button>
            ) : (
                <form onSubmit={e => { e.preventDefault(); post(`/org/reports/${report.id}/bounty`); }} className="space-y-3">
                    <div>
                        <label className="bs-label">Amount (NGN)</label>
                        <input type="number" min="0" className={inputCls} value={data.amount} onChange={e => setData('amount', e.target.value)} placeholder="50000" />
                        {errors.amount && <p className="bs-input-error">{errors.amount}</p>}
                    </div>
                    <div>
                        <label className="bs-label">Notes (optional)</label>
                        <textarea className={inputCls} rows={2} value={data.notes} onChange={e => setData('notes', e.target.value)} />
                    </div>
                    <div className="flex gap-2">
                        <button type="button" onClick={() => setShow(false)} className="bs-btn-secondary flex-1">Cancel</button>
                        <button type="submit" disabled={processing} className="bs-btn-primary flex-1">
                            {processing ? 'Awarding...' : 'Award'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}

function CommentThread({ report }) {
    const { data, setData, post, processing, reset } = useForm({ message: '' });

    const submit = (e) => {
        e.preventDefault();
        post(`/org/reports/${report.id}/comments`, { onSuccess: () => reset() });
    };

    return (
        <div className="bs-card p-6">
            <h3 className="bs-card-title mb-4">Comments ({report.comments?.length || 0})</h3>
            <div className="space-y-4 mb-4 max-h-80 overflow-y-auto">
                {report.comments?.length === 0 && (
                    <p className="py-4 text-center text-sm text-ink-muted">No comments yet.</p>
                )}
                {report.comments?.map(c => (
                    <div key={c.id} className="flex gap-3">
                        <div className="bs-avatar h-8 w-8">
                            <User size={14} className="text-ink-muted" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-medium text-ink">{c.user?.name}</span>
                                <span className="text-xs text-ink-muted">{new Date(c.created_at).toLocaleString()}</span>
                            </div>
                            <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">{c.message}</p>
                        </div>
                    </div>
                ))}
            </div>
            <form onSubmit={submit} className="flex gap-2">
                <textarea className={`${inputCls} flex-1`} rows={2} value={data.message} onChange={e => setData('message', e.target.value)} placeholder="Add a comment..." />
                <button type="submit" disabled={processing || !data.message} className="bs-btn-primary self-end px-3">
                    <Send size={16} />
                </button>
            </form>
        </div>
    );
}

export default function ShowReport({ report }) {
    return (
        <>
            <Head title={report.title} />
            <DashboardLayout
                title={report.title}
                subtitle={
                    <span className="flex flex-wrap items-center gap-2">
                        <SeverityBadge severity={report.severity} />
                        <StatusBadge status={report.status} />
                        <span className="inline-flex items-center gap-1 text-sm text-ink-muted">
                            <Clock size={13} /> Submitted {new Date(report.created_at).toLocaleString()}
                        </span>
                    </span>
                }
                actions={
                    <Link href="/org/reports" className="bs-btn-secondary">
                        <ArrowLeft size={16} /> Back to Reports
                    </Link>
                }
            >

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Report Header */}
                        <div className="bs-card p-6">
                            <div className="grid grid-cols-1 gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
                                <div>
                                    <span className="text-ink-muted">Program</span>
                                    <p className="mt-0.5 font-medium text-ink">{report.program?.title}</p>
                                </div>
                                <div>
                                    <span className="text-ink-muted">Researcher</span>
                                    <p className="mt-0.5 font-medium text-ink">
                                        {report.researcher?.first_name} {report.researcher?.last_name}
                                    </p>
                                </div>
                                <div>
                                    <span className="text-ink-muted">Asset</span>
                                    <p className="mt-0.5 font-medium text-ink">{report.asset}</p>
                                </div>
                                <div>
                                    <span className="text-ink-muted">Weakness</span>
                                    <p className="mt-0.5 font-medium text-ink">{report.weakness}</p>
                                </div>
                                {report.cvss_score && (
                                    <div>
                                        <span className="text-ink-muted">CVSS Score</span>
                                        <p className="mt-0.5 font-medium text-ink">{report.cvss_score}</p>
                                    </div>
                                )}
                                {report.url && (
                                    <div>
                                        <span className="text-ink-muted">URL</span>
                                        <a href={report.url} target="_blank" rel="noopener noreferrer" className="mt-0.5 block break-all text-sm font-medium text-ink hover:underline">{report.url}</a>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bs-card p-6">
                            <h3 className="bs-card-title mb-3">Description</h3>
                            <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">{report.description}</p>
                        </div>

                        {report.steps_to_reproduce && (
                            <div className="bs-card p-6">
                                <h3 className="bs-card-title mb-3">Steps to Reproduce</h3>
                                <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">{report.steps_to_reproduce}</p>
                            </div>
                        )}

                        {report.proof_of_concept && (
                            <div className="bs-card p-6">
                                <h3 className="bs-card-title mb-3">Proof of Concept</h3>
                                <pre className="overflow-x-auto rounded-lg bg-surface-muted p-4 font-mono text-[0.85rem] text-ink-soft">{report.proof_of_concept}</pre>
                            </div>
                        )}

                        <div className="bs-card p-6">
                            <h3 className="bs-card-title mb-3">Impact</h3>
                            <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">{report.impact}</p>
                        </div>

                        {report.triage_notes && (
                            <div className="rounded-card bg-amber-50 p-6 shadow-card dark:bg-amber-400/10">
                                <h3 className="mb-3 font-sans text-[1.05rem] font-semibold tracking-normal text-amber-800 dark:text-amber-300">Triage Notes (Internal)</h3>
                                <p className="whitespace-pre-wrap text-sm text-amber-700 dark:text-amber-400">{report.triage_notes}</p>
                            </div>
                        )}

                        <CommentThread report={report} />
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <TriagePanel report={report} />
                        <BountyPanel report={report} />

                        {/* Researcher Info */}
                        <div className="bs-card p-6">
                            <h3 className="bs-card-title mb-3">Researcher</h3>
                            <div className="flex items-center gap-3">
                                <div className="bs-avatar">
                                    <User size={16} className="text-ink-muted" />
                                </div>
                                <div>
                                    <p className="mt-0.5 font-medium text-ink">{report.researcher?.first_name} {report.researcher?.last_name}</p>
                                    <p className="text-xs text-ink-muted">{report.researcher?.reputation_points || 0} reputation points</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
