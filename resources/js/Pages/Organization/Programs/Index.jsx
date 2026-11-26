import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Plus, Shield, FileText, ChevronRight, Globe, Lock } from 'lucide-react';

export default function ProgramsIndex({ programs, type, typeLabel }) {
    const label = typeLabel || 'All Programs';
    const list = programs?.data || programs || [];

    return (
        <>
            <Head title={label} />
            <DashboardLayout
                title={label}
                subtitle="Manage your security programs and track incoming reports."
                actions={
                    <Link href="/org/programs/create" className="bs-btn-primary">
                        <Plus size={16} />
                        New Program
                    </Link>
                }
            >
                {list.length === 0 ? (
                    <div className="bs-card px-6 py-16 text-center">
                        <Shield size={32} className="mx-auto mb-4 text-ink-muted" />
                        <h3 className="mb-2 font-sans text-lg font-semibold tracking-normal text-ink">No programs yet</h3>
                        <p className="mb-6 text-ink-muted">Create your first security program to start receiving vulnerability reports.</p>
                        <Link href="/org/programs/create" className="bs-btn-primary">
                            <Plus size={16} /> Create Program
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {list.map((program) => (
                            <Link
                                key={program.id}
                                href={`/org/programs/${program.id}`}
                                className="bs-card group flex flex-col p-6 transition-shadow hover:shadow-pop"
                            >
                                <div className="mb-3 flex items-start justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-3">
                                        {program.logo_path ? (
                                            <img src={`/storage/${program.logo_path}`} alt={program.title} className="h-10 w-10 rounded-lg object-cover" />
                                        ) : (
                                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-surface-muted">
                                                <Shield size={20} className="text-ink-muted" />
                                            </div>
                                        )}
                                        <div className="min-w-0">
                                            <h3 className="mb-1 truncate font-sans font-semibold tracking-normal text-ink group-hover:underline">
                                                {program.title}
                                            </h3>
                                            <StatusBadge status={program.type} />
                                        </div>
                                    </div>
                                    <span className={`bs-badge ${program.is_active ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300' : 'bg-surface-muted text-ink-muted'}`}>
                                        {program.is_active ? 'Active' : 'Paused'}
                                    </span>
                                </div>

                                <p className="mb-4 line-clamp-2 text-sm text-ink-muted">
                                    {program.description}
                                </p>

                                <div className="mt-auto flex items-center justify-between text-sm text-ink-muted">
                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-1">
                                            <FileText size={14} />
                                            {program.reports_count ?? 0} reports
                                        </span>
                                        <span className="flex items-center gap-1">
                                            {program.is_public ? <><Globe size={14} /> Public</> : <><Lock size={14} /> Private</>}
                                        </span>
                                    </div>
                                    <ChevronRight size={16} className="transition-colors group-hover:text-ink" />
                                </div>

                                {program.critical_bounty_range && (
                                    <div className="mt-4 border-t border-line pt-3">
                                        <p className="text-xs text-ink-muted">
                                            Critical: <span className="font-semibold text-red-700 dark:text-red-400">{program.critical_bounty_range} NGN</span>
                                        </p>
                                    </div>
                                )}
                            </Link>
                        ))}
                    </div>
                )}

                {programs?.links && (
                    <div className="mt-6 flex justify-center gap-1">
                        {programs.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url || '#'}
                                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${link.active ? 'bg-navy text-white dark:bg-slate-100 dark:text-slate-900' : 'text-ink-soft hover:bg-surface hover:text-ink'} ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </DashboardLayout>
        </>
    );
}
