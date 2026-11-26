import { Head, Link, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import { FileText, Filter } from 'lucide-react';

const selectCls = 'bs-input w-auto py-2 pr-9 text-sm';

const STATUS_TABS = [
    { value: '', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'triaged', label: 'Triaged' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'cancelled', label: 'Cancelled' },
];

export default function ReportsIndex({ reports, programs, filters }) {
    const list = reports?.data || [];

    const applyFilter = (key, value) => {
        router.get('/org/reports', { ...filters, [key]: value || undefined }, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Incoming Reports" />
            <DashboardLayout
                title="Incoming Reports"
                subtitle="Review and triage vulnerability reports submitted to your programs."
            >
                <div className="bs-card overflow-hidden">
                    {/* Filters */}
                    <div className="flex flex-col gap-3 border-b border-line px-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="bs-tabs -mb-px border-b-0">
                            {STATUS_TABS.map(t => (
                                <button
                                    key={t.value}
                                    type="button"
                                    onClick={() => applyFilter('status', t.value)}
                                    className={`bs-tab ${(filters.status || '') === t.value ? 'bs-tab-active' : ''}`}
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pb-3 lg:pb-0">
                            <Filter size={16} className="text-ink-muted" />
                            <select className={selectCls} value={filters.severity || ''} onChange={e => applyFilter('severity', e.target.value)}>
                                <option value="">All Severities</option>
                                <option value="critical">Critical</option>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                                <option value="informational">Informational</option>
                            </select>
                            <select className={selectCls} value={filters.program_id || ''} onChange={e => applyFilter('program_id', e.target.value)}>
                                <option value="">All Programs</option>
                                {programs?.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                            </select>
                        </div>
                    </div>

                    {list.length === 0 ? (
                        <div className="px-6 py-16 text-center">
                            <FileText size={32} className="mx-auto mb-4 text-ink-muted" />
                            <p className="text-ink-muted">No reports found.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="bs-table">
                                <thead>
                                    <tr>
                                        <th>Report</th>
                                        <th>Program</th>
                                        <th>Researcher</th>
                                        <th>Severity</th>
                                        <th>Status</th>
                                        <th>Submitted</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {list.map(report => (
                                        <tr key={report.id}>
                                            <td>
                                                <Link href={`/org/reports/${report.id}`} className="font-medium text-ink hover:underline">
                                                    {report.title}
                                                </Link>
                                            </td>
                                            <td className="!text-ink-muted">{report.program?.title}</td>
                                            <td className="!text-ink-muted">
                                                {report.researcher?.first_name} {report.researcher?.last_name}
                                            </td>
                                            <td><SeverityBadge severity={report.severity} /></td>
                                            <td><StatusBadge status={report.status} /></td>
                                            <td className="whitespace-nowrap text-sm !text-ink-muted">
                                                {new Date(report.created_at).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {reports?.links && (
                    <div className="mt-6 flex justify-center gap-1">
                        {reports.links.map((link, i) => (
                            <Link key={i} href={link.url || '#'} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${link.active ? 'bg-navy text-white dark:bg-slate-100 dark:text-slate-900' : 'text-ink-soft hover:bg-surface hover:text-ink'} ${!link.url ? 'pointer-events-none opacity-40' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                        ))}
                    </div>
                )}
            </DashboardLayout>
        </>
    );
}
