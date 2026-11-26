import { Head, Link, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import { FileText } from 'lucide-react';

const STATUS_TABS = [
    ['', 'All Statuses'],
    ['pending', 'Pending'],
    ['triaged', 'Triaged'],
    ['resolved', 'Resolved'],
    ['cancelled', 'Cancelled'],
];

export default function SubmissionsIndex({ submissions, filters, stats }) {
    const list = submissions?.data || [];

    const applyFilter = (key, value) => {
        router.get('/researcher/submissions', { ...filters, [key]: value || undefined }, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="My Submissions" />
            <DashboardLayout
                title="My Submissions"
                subtitle="Track all your vulnerability reports."
            >
                {/* Stats */}
                {stats && (
                    <div className="bs-kpis mb-6 grid-cols-2 md:grid-cols-4">
                        {[
                            { label: 'Total', value: stats.total },
                            { label: 'Pending', value: stats.pending },
                            { label: 'Triaged', value: stats.triaged },
                            { label: 'Resolved', value: stats.resolved },
                        ].map((s, i) => (
                            <div key={i} className="bs-kpi">
                                <p className="bs-kpi-label">{s.label}</p>
                                <p className="bs-kpi-value">{s.value}</p>
                            </div>
                        ))}
                    </div>
                )}

                <div className="bs-card overflow-hidden">
                    {/* Filters */}
                    <div className="flex flex-col gap-3 border-b border-line px-6 pt-2 sm:flex-row sm:items-end sm:justify-between">
                        <div className="bs-tabs -mb-px border-b-0">
                            {STATUS_TABS.map(([val, label]) => (
                                <button
                                    key={val}
                                    type="button"
                                    onClick={() => applyFilter('status', val)}
                                    className={`bs-tab ${(filters.status || '') === val ? 'bs-tab-active' : ''}`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        <div className="pb-3 sm:w-48">
                            <select className="bs-input py-2 text-sm" value={filters.severity || ''} onChange={e => applyFilter('severity', e.target.value)}>
                                <option value="">All Severities</option>
                                <option value="critical">Critical</option>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                                <option value="informational">Informational</option>
                            </select>
                        </div>
                    </div>

                    {list.length === 0 ? (
                        <div className="px-6 py-16 text-center">
                            <FileText size={32} className="mx-auto mb-3 text-ink-muted" />
                            <h3 className="mb-1 font-sans text-[1.05rem] font-semibold tracking-normal text-ink">No submissions yet</h3>
                            <p className="mb-6 text-sm text-ink-muted">Browse programs and submit your first vulnerability report.</p>
                            <Link href="/researcher/programs" className="bs-btn-primary">
                                Browse Programs
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="bs-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Program</th>
                                        <th>Severity</th>
                                        <th>Status</th>
                                        <th>Bounty</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {list.map(report => (
                                        <tr key={report.id}>
                                            <td>
                                                <Link href={`/researcher/submissions/${report.id}`} className="font-medium text-ink hover:underline">
                                                    {report.title}
                                                </Link>
                                            </td>
                                            <td className="!text-ink-muted">{report.program?.title}</td>
                                            <td><SeverityBadge severity={report.severity} /></td>
                                            <td><StatusBadge status={report.status} /></td>
                                            <td>
                                                {report.bounty ? (
                                                    <span className="font-medium tabular-nums text-emerald-700 dark:text-emerald-300">₦{Number(report.bounty.amount).toLocaleString()}</span>
                                                ) : (
                                                    <span className="text-ink-muted">—</span>
                                                )}
                                            </td>
                                            <td className="whitespace-nowrap text-sm !text-ink-muted">{new Date(report.created_at).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {submissions?.links && (
                    <div className="mt-6 flex flex-wrap justify-center gap-1">
                        {submissions.links.map((link, i) => (
                            <Link key={i} href={link.url || '#'} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${link.active ? 'bg-navy text-white dark:bg-slate-100 dark:text-slate-900' : 'text-ink-soft hover:bg-surface hover:text-ink'} ${!link.url ? 'pointer-events-none opacity-40' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                        ))}
                    </div>
                )}
            </DashboardLayout>
        </>
    );
}
