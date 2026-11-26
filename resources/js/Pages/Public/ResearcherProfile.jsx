import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Trophy, DollarSign, FileText, Globe,
    CheckCircle, ArrowLeft
} from 'lucide-react';
import SeverityBadge from '@/Components/SeverityBadge';
import StatusBadge from '@/Components/StatusBadge';
import SiteNavbar from '@/Components/Marketing/SiteNavbar';
import SiteFooter from '@/Components/Marketing/SiteFooter';

const RANK_LABELS = { 1: '🥇', 2: '🥈', 3: '🥉' };

const BADGE_THRESHOLDS = [
    { label: 'First Blood', icon: '🩸', condition: s => s.reports_submitted >= 1 },
    { label: 'Bug Hunter', icon: '🐛', condition: s => s.reports_submitted >= 10 },
    { label: 'Elite Hunter', icon: '⚡', condition: s => s.reports_submitted >= 50 },
    { label: 'Hall of Fame', icon: '🏆', condition: s => s.reputation_points >= 1000 },
    { label: 'Millionaire', icon: '💰', condition: s => s.total_earned >= 1000000 },
    { label: 'Prolific', icon: '📋', condition: s => s.reports_resolved >= 20 },
];

const card = 'bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm';

export default function ResearcherProfile({ researcher, stats, rank, recentActivity }) {
    const badges = BADGE_THRESHOLDS.filter(b => b.condition(stats));
    const rankEmoji = RANK_LABELS[rank] ?? `#${rank}`;

    return (
        <>
            <Head title={`${researcher.first_name} ${researcher.last_name} — Bluestrike Researcher`} />
            <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">
                <SiteNavbar />

                <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-blue-950/40 dark:via-gray-900 dark:to-emerald-950/40 pt-28 pb-10">
                    <div className="absolute top-10 right-0 w-96 h-96 bg-blue-100 dark:bg-blue-900 rounded-full opacity-40 blur-3xl pointer-events-none" />
                    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <Link href="/programs" className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-300 mb-6 transition-colors">
                            <ArrowLeft size={14} /> Browse Programs
                        </Link>

                        {/* Profile Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`${card} shadow-md p-6 sm:p-8`}
                        >
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                                {/* Avatar */}
                                <div className="relative">
                                    {researcher.image_path ? (
                                        <img
                                            src={`/storage/${researcher.image_path}`}
                                            alt={researcher.first_name}
                                            className="w-24 h-24 rounded-2xl object-cover border border-gray-100 dark:border-gray-800"
                                        />
                                    ) : (
                                        <div className="w-24 h-24 rounded-2xl bg-blue-600 flex items-center justify-center font-display text-3xl font-semibold text-white">
                                            {researcher.first_name?.[0]}{researcher.last_name?.[0]}
                                        </div>
                                    )}
                                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-full flex items-center justify-center shadow-sm text-sm font-semibold tabular-nums">
                                        {rankEmoji}
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <h1 className="font-display text-3xl font-semibold tracking-[-0.02em] text-gray-900 dark:text-white">
                                        {researcher.first_name} {researcher.last_name}
                                    </h1>
                                    {researcher.country && (
                                        <p className="text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1 text-sm">
                                            <Globe size={14} /> {researcher.country}
                                        </p>
                                    )}
                                    {researcher.bio && (
                                        <p className="text-gray-600 dark:text-gray-300 mt-3 text-sm leading-relaxed max-w-lg">{researcher.bio}</p>
                                    )}
                                    {badges.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {badges.map(b => (
                                                <span key={b.label} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">
                                                    {b.icon} {b.label}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="text-right hidden md:block">
                                    <div className="inline-flex items-center gap-3 px-4 py-3 bg-amber-50 dark:bg-amber-400/10 rounded-xl">
                                        <Trophy size={18} className="text-amber-600 dark:text-amber-400" />
                                        <div className="text-left">
                                            <p className="font-display text-lg font-semibold tabular-nums text-amber-700 dark:text-amber-300 leading-tight">{stats.reputation_points} pts</p>
                                            <p className="text-xs text-amber-700/80 dark:text-amber-400">Reputation</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {[
                            { label: 'Reports Submitted', value: stats.reports_submitted, icon: <FileText size={16} /> },
                            { label: 'Reports Resolved', value: stats.reports_resolved, icon: <CheckCircle size={16} /> },
                            { label: 'Total Earned', value: `₦${Number(stats.total_earned).toLocaleString()}`, icon: <DollarSign size={16} /> },
                            { label: 'Global Rank', value: `#${rank}`, icon: <Trophy size={16} /> },
                        ].map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08 }}
                                className={`${card} hover:shadow-md transition-shadow px-5 py-5`}
                            >
                                <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 mb-2">{s.icon}</div>
                                <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums text-blue-600 mb-1 truncate">{s.value}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{s.label}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Recent Activity */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className={`${card} p-6`}
                    >
                        <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <FileText size={18} className="text-gray-400" /> Recent Activity
                        </h2>
                        {(!recentActivity || recentActivity.length === 0) ? (
                            <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-8">No public activity yet.</p>
                        ) : (
                            <div className="divide-y divide-gray-100 dark:divide-gray-800">
                                {recentActivity.map(report => (
                                    <div key={report.id} className="flex items-center justify-between py-3.5">
                                        <div className="flex-1 min-w-0 mr-3">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{report.title}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{report.program?.title}</p>
                                        </div>
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            <SeverityBadge severity={report.severity} />
                                            <StatusBadge status={report.status} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* CTA */}
                    <div className="mt-10 text-center">
                        <p className="text-gray-500 dark:text-gray-400 mb-4">Want to join {researcher.first_name} on the leaderboard?</p>
                        <Link
                            href="/register"
                            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-none hover:-translate-y-0.5"
                        >
                            Create Researcher Account
                        </Link>
                    </div>
                </div>

                <SiteFooter />
            </div>
        </>
    );
}
