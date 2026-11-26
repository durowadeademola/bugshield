import { Head, Link, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Search, Shield, FileText, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function ProgramsIndex({ programs, filters }) {
    const list = programs?.data || [];
    const [search, setSearch] = useState(filters.search || '');

    const applySearch = (e) => {
        e.preventDefault();
        router.get('/researcher/programs', { ...filters, search }, { preserveState: true, replace: true });
    };

    const filterType = (type) => {
        router.get('/researcher/programs', { ...filters, type: type || undefined, search }, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Browse Programs" />
            <DashboardLayout
                title="Bug Bounty Programs"
                subtitle="Browse active programs and submit your vulnerability findings."
            >
                {/* Search & Filters */}
                <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="bs-tabs lg:border-b-0">
                        {[['', 'All'], ['bug_bounty', 'Bug Bounty'], ['vdp', 'VDP'], ['pentest', 'Pentest']].map(([val, label]) => (
                            <button key={val} onClick={() => filterType(val)} className={`bs-tab ${filters.type === val || (!val && !filters.type) ? 'bs-tab-active' : ''}`}>
                                {label}
                            </button>
                        ))}
                    </div>
                    <form onSubmit={applySearch} className="flex gap-2 lg:w-96">
                        <div className="relative flex-1">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                            <input
                                className="bs-input pl-9"
                                placeholder="Search programs..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="bs-btn-primary">Search</button>
                    </form>
                </div>

                {list.length === 0 ? (
                    <div className="bs-card py-16 text-center">
                        <Shield size={32} className="mx-auto mb-3 text-ink-muted" />
                        <p className="text-ink-muted">No programs found.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {list.map(program => (
                            <Link
                                key={program.id}
                                href={`/researcher/programs/${program.id}`}
                                className="bs-card group flex flex-col p-6 transition-shadow hover:shadow-pop"
                            >
                                <div className="mb-3 flex items-start gap-3">
                                    {program.organization?.logo_path ? (
                                        <img src={`/storage/${program.organization.logo_path}`} className="h-10 w-10 rounded-lg object-cover" alt="" />
                                    ) : (
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted">
                                            <Shield size={18} className="text-ink-muted" />
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <h3 className="truncate font-sans text-[1.05rem] font-semibold tracking-normal text-ink group-hover:underline">{program.title}</h3>
                                        <p className="text-sm text-ink-muted">{program.organization?.name}</p>
                                    </div>
                                    <StatusBadge status={program.type} />
                                </div>

                                <p className="mb-4 line-clamp-2 text-sm text-ink-soft">{program.description}</p>

                                <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm text-ink-muted">
                                    <span className="flex items-center gap-1.5"><FileText size={14} />{program.reports_count ?? 0} reports</span>
                                    {program.critical_bounty_range && (
                                        <span className="font-medium text-red-700 dark:text-red-300">Critical: ₦{program.critical_bounty_range}</span>
                                    )}
                                    <ChevronRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {programs?.links && (
                    <div className="mt-6 flex flex-wrap justify-center gap-1">
                        {programs.links.map((link, i) => (
                            <Link key={i} href={link.url || '#'} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${link.active ? 'bg-navy text-white dark:bg-slate-100 dark:text-slate-900' : 'text-ink-soft hover:bg-surface hover:text-ink'} ${!link.url ? 'pointer-events-none opacity-40' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                        ))}
                    </div>
                )}
            </DashboardLayout>
        </>
    );
}
