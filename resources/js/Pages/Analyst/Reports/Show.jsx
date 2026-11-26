import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import { ArrowLeft, User, Send, Clock } from 'lucide-react';

const inputCls = 'bs-input';

function TriagePanel({ report }) {
    const { data, setData, patch, processing } = useForm({
        status: report.status,
        triage_notes: report.triage_notes || '',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(`/analyst/reports/${report.id}/status`);
    };

    return (
        <div className="bs-card p-6">
            <h3 className="bs-card-title mb-4">Triage</h3>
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
                    <textarea className={inputCls} rows={3} value={data.triage_notes} onChange={e => setData('triage_notes', e.target.value)} placeholder="Internal triage notes..." />
                </div>
                <button type="submit" disabled={processing} className="bs-btn-primary w-full">
                    {processing ? 'Updating...' : 'Update Status'}
                </button>
            </form>
        </div>
    );
}

export default function AnalystShowReport({ report }) {
    const { data, setData, post, processing, reset } = useForm({ message: '' });

    const submitComment = (e) => {
        e.preventDefault();
        post(`/analyst/reports/${report.id}/comments`, { onSuccess: () => reset() });
    };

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
                            <Clock size={13} /> {new Date(report.created_at).toLocaleString()}
                        </span>
                    </span>
                }
                actions={
                    <Link href="/analyst/reports" className="bs-btn-secondary">
                        <ArrowLeft size={16} /> Back to Reports
                    </Link>
                }
            >

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="space-y-6 lg:col-span-2">
                        {/* Header */}
                        <div className="bs-card p-6">
                            <div className="grid grid-cols-1 gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
                                <div><span className="text-ink-muted">Program</span><p className="mt-0.5 font-medium text-ink">{report.program?.title}</p></div>
                                <div><span className="text-ink-muted">Researcher</span><p className="mt-0.5 font-medium text-ink">{report.researcher?.first_name} {report.researcher?.last_name}</p></div>
                                <div><span className="text-ink-muted">Asset</span><p className="mt-0.5 font-medium text-ink">{report.asset}</p></div>
                                <div><span className="text-ink-muted">Weakness</span><p className="mt-0.5 font-medium text-ink">{report.weakness}</p></div>
                                {report.cvss_score && <div><span className="text-ink-muted">CVSS</span><p className="mt-0.5 font-medium text-ink">{report.cvss_score}</p></div>}
                                {report.url && <div><span className="text-ink-muted">URL</span><a href={report.url} target="_blank" rel="noopener noreferrer" className="mt-0.5 block break-all font-medium text-ink hover:underline">{report.url}</a></div>}
                            </div>
                        </div>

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

                        {/* Comments */}
                        <div className="bs-card p-6">
                            <h3 className="bs-card-title mb-4">Comments ({report.comments?.length || 0})</h3>
                            <div className="space-y-4 mb-4 max-h-80 overflow-y-auto">
                                {(!report.comments || report.comments.length === 0) && <p className="py-4 text-center text-sm text-ink-muted">No comments yet.</p>}
                                {report.comments?.map(c => (
                                    <div key={c.id} className="flex gap-3">
                                        <div className="bs-avatar h-8 w-8"><User size={14} className="text-ink-muted" /></div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1"><span className="text-sm font-medium text-ink">{c.user?.name}</span><span className="text-xs text-ink-muted">{new Date(c.created_at).toLocaleString()}</span></div>
                                            <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">{c.message}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <form onSubmit={submitComment} className="flex gap-2">
                                <textarea className={`${inputCls} flex-1`} rows={2} value={data.message} onChange={e => setData('message', e.target.value)} placeholder="Add a comment..." />
                                <button type="submit" disabled={processing || !data.message} className="bs-btn-primary self-end px-3"><Send size={16} /></button>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <TriagePanel report={report} />

                        {report.bounty && (
                            <div className="bs-card p-6">
                                <h3 className="bs-card-title mb-2">Bounty Awarded</h3>
                                <p className="mb-3 text-2xl font-semibold tabular-nums tracking-display text-emerald-700 dark:text-emerald-400">₦{Number(report.bounty.amount).toLocaleString()}</p>
                                <StatusBadge status={report.bounty.status} />
                            </div>
                        )}

                        <div className="bs-card p-6">
                            <h3 className="bs-card-title mb-3">Researcher</h3>
                            <div className="flex items-center gap-3">
                                <div className="bs-avatar"><User size={16} className="text-ink-muted" /></div>
                                <div>
                                    <p className="mt-0.5 font-medium text-ink">{report.researcher?.first_name} {report.researcher?.last_name}</p>
                                    <p className="text-xs text-ink-muted">{report.researcher?.reputation_points || 0} pts</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
