import { Head, Link, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Shield, FileText, Search } from 'lucide-react';
import { useState } from 'react';

export default function AnalystProgramsIndex({ programs, filters }) {
    const list = programs?.data || [];
    const [search, setSearch] = useState(filters.search || '');

    const applySearch = (e) => {
        e.preventDefault();
        router.get('/analyst/programs', { ...filters, search }, { preserveState: true, replace: true });
    };

    const filterType = (type) => {
        router.get('/analyst/programs', { type: type || undefined, search }, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Programs" />
            <DashboardLayout
                title="Programs"
                subtitle="All active bug bounty programs across the platform."
            >
                <div className="bs-card overflow-hidden">
                    <div className="flex flex-col gap-3 border-b border-line px-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="bs-tabs -mb-px border-b-0">
                            {[['', 'All'], ['bug_bounty', 'Bug Bounty'], ['vdp', 'VDP'], ['pentest', 'Pentest']].map(([val, label]) => (
                                <button key={val} type="button" onClick={() => filterType(val)} className={`bs-tab ${filters.type === val || (!val && !filters.type) ? 'bs-tab-active' : ''}`}>{label}</button>
                            ))}
                        </div>
                        <form onSubmit={applySearch} className="flex gap-2 pb-3 lg:w-96 lg:pb-0">
                            <div className="relative flex-1">
                                <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                                <input className="bs-input py-2 pl-9 text-sm" placeholder="Search programs..." value={search} onChange={e => setSearch(e.target.value)} />
                            </div>
                            <button type="submit" className="bs-btn-primary py-2">Search</button>
                        </form>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="bs-table">
                            <thead>
                                <tr>
                                    <th>Program</th>
                                    <th>Organization</th>
                                    <th>Type</th>
                                    <th>Reports</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {list.length === 0 ? (
                                    <tr><td colSpan={5} className="py-12 text-center !text-ink-muted">No programs found.</td></tr>
                                ) : list.map(program => (
                                    <tr key={program.id}>
                                        <td>
                                            <Link href={`/analyst/programs/${program.id}`} className="flex items-center gap-2 font-medium text-ink hover:underline">
                                                <Shield size={14} className="flex-shrink-0 text-ink-muted" />
                                                {program.title}
                                            </Link>
                                        </td>
                                        <td className="!text-ink-muted">{program.organization?.name}</td>
                                        <td><StatusBadge status={program.type} /></td>
                                        <td>
                                            <span className="flex items-center gap-1 tabular-nums text-ink-soft">
                                                <FileText size={14} className="text-ink-muted" />{program.reports_count ?? 0}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`bs-badge ${program.is_active ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300' : 'bg-surface-muted text-ink-muted'}`}>
                                                {program.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {programs?.links && (
                    <div className="mt-6 flex justify-center gap-1">
                        {programs.links.map((link, i) => (
                            <Link key={i} href={link.url || '#'} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${link.active ? 'bg-navy text-white dark:bg-slate-100 dark:text-slate-900' : 'text-ink-soft hover:bg-surface hover:text-ink'} ${!link.url ? 'pointer-events-none opacity-40' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                        ))}
                    </div>
                )}
            </DashboardLayout>
        </>
    );
}
