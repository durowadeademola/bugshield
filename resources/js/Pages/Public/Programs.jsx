import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Search, Shield, Globe, FileText, ChevronRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SiteNavbar from '@/Components/Marketing/SiteNavbar';
import SiteFooter from '@/Components/Marketing/SiteFooter';

const TYPE_FILTERS = [
    { value: '', label: 'All Programs' },
    { value: 'bug_bounty', label: 'Bug Bounty' },
    { value: 'vdp', label: 'VDP' },
    { value: 'pentest', label: 'Pentest' },
];

const TYPE_COLORS = {
    bug_bounty: 'bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    vdp: 'bg-violet-50 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
    pentest: 'bg-rose-50 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
};

function ProgramCard({ program, index }) {
    const typeClass = TYPE_COLORS[program.type] || TYPE_COLORS.bug_bounty;
    const typeLabel = program.type === 'bug_bounty' ? 'Bug Bounty' : program.type === 'vdp' ? 'VDP' : 'Pentest';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (index % 6) * 0.05 }}
            className="flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow p-6"
        >
            <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3 min-w-0">
                    {program.organization?.logo_path ? (
                        <img
                            src={`/storage/${program.organization.logo_path}`}
                            alt={program.organization.name}
                            className="w-12 h-12 flex-shrink-0 rounded-xl object-contain border border-gray-100 dark:border-gray-800 bg-white p-1"
                        />
                    ) : (
                        <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                            <Shield size={20} className="text-blue-600 dark:text-blue-400" />
                        </div>
                    )}
                    <div className="min-w-0">
                        <h3 className="font-display font-semibold text-gray-900 dark:text-white text-lg leading-snug">{program.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{program.organization?.name}</p>
                    </div>
                </div>
                <span className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${typeClass}`}>{typeLabel}</span>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2 mb-4">
                {program.description}
            </p>

            {program.critical_bounty_range && (
                <div className="mb-4 space-y-1.5">
                    {[
                        ['Critical', program.critical_bounty_range, 'text-red-600 dark:text-red-400'],
                        ['High', program.high_bounty_range, 'text-orange-600 dark:text-orange-400'],
                        ['Medium', program.medium_bounty_range, 'text-amber-600 dark:text-amber-400'],
                    ].filter(([, val]) => val).slice(0, 2).map(([label, val, color]) => (
                        <div key={label} className="flex items-center justify-between text-xs">
                            <span className="text-gray-500 dark:text-gray-400">{label}</span>
                            <span className={`font-semibold tabular-nums ${color}`}>{val}</span>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                <div className="flex gap-3 text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1"><FileText size={12} />{program.reports_count} reports</span>
                </div>
                <Link
                    href={`/researcher/programs/${program.id}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:gap-2 transition-all"
                >
                    View Program <ChevronRight size={14} />
                </Link>
            </div>
        </motion.div>
    );
}

export default function PublicPrograms({ programs, filters, stats }) {
    const [search, setSearch] = useState(filters?.search ?? '');

    const applyFilter = (params) => {
        router.get('/programs', { ...filters, ...params }, { preserveScroll: true, replace: true });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        applyFilter({ search });
    };

    const programList = programs?.data ?? programs ?? [];

    return (
        <>
            <Head title="Bug Bounty Programs — Bluestrike" />
            <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">
                <SiteNavbar />

                {/* Hero */}
                <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-blue-950/40 dark:via-gray-900 dark:to-emerald-950/40">
                    <div className="absolute top-10 right-0 w-96 h-96 bg-blue-100 dark:bg-blue-900 rounded-full opacity-40 blur-3xl pointer-events-none" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] leading-tight text-gray-900 dark:text-white mb-3">
                            Bug Bounty <span className="text-blue-600">Programs</span>
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Find and report vulnerabilities in Africa's top companies</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
                            {[
                                { label: 'Active Programs', value: stats?.total_programs ?? 0 },
                                { label: 'Researchers', value: stats?.total_researchers ?? 0 },
                                { label: 'Bounties Paid (NGN)', value: `₦${Number(stats?.total_bounties_paid ?? 0).toLocaleString()}` },
                            ].map(s => (
                                <div key={s.label} className="bg-white dark:bg-gray-900 rounded-2xl px-6 py-5 shadow-md border border-gray-100 dark:border-gray-800">
                                    <p className="font-display text-3xl font-semibold tabular-nums text-blue-600 mb-1">{s.value}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {/* Search + filters */}
                    <div className="flex flex-col lg:flex-row gap-3 mb-8">
                        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                            <div className="relative flex-1">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search programs or organizations..."
                                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                                />
                            </div>
                            <button type="submit" className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">
                                Search
                            </button>
                        </form>
                        <div className="flex gap-2 flex-wrap">
                            {TYPE_FILTERS.map(f => (
                                <button
                                    key={f.value}
                                    onClick={() => applyFilter({ type: f.value, search })}
                                    className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                                        (filters?.type ?? '') === f.value
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300'
                                    }`}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {programList.length === 0 ? (
                        <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                            <Globe size={36} className="mx-auto text-gray-300 dark:text-gray-600 mb-3" />
                            <p className="text-gray-500 dark:text-gray-400">No programs found matching your criteria.</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {programList.map((p, i) => <ProgramCard key={p.id} program={p} index={i} />)}
                            </div>

                            {/* Pagination */}
                            {programs?.links && programs.links.length > 3 && (
                                <div className="flex flex-wrap justify-center gap-2 mt-10">
                                    {programs.links.map((link, i) => (
                                        <Link
                                            key={i}
                                            href={link.url ?? '#'}
                                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                                link.active
                                                    ? 'bg-blue-600 text-white'
                                                    : link.url
                                                        ? 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300'
                                                        : 'opacity-40 cursor-not-allowed bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-400'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* CTA Banner */}
                <section className="py-20 bg-gradient-to-br from-blue-700 to-emerald-800 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500 rounded-full opacity-10 blur-3xl pointer-events-none" />
                    <div className="relative z-10 max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-4">Ready to start hunting?</h2>
                        <p className="text-blue-100 text-lg mb-8">Create a free researcher account and start earning Naira for valid vulnerabilities.</p>
                        <Link
                            href="/register"
                            className="inline-flex items-center gap-2 bg-white text-blue-700 dark:bg-gray-900 dark:text-blue-400 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-800 transition-all shadow-xl hover:-translate-y-0.5"
                        >
                            Create Free Account <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>

                <SiteFooter />
            </div>
        </>
    );
}
