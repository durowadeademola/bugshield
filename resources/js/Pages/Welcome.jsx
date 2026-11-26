import { Head, Link } from '@inertiajs/react';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
    Shield, Bug, DollarSign, Users, ArrowRight, CheckCircle,
    Globe, Award, Zap, ChevronRight, Star, TrendingUp,
    Search, FileText, CreditCard, Building2, Code2, Target
} from 'lucide-react';
import SiteNavbar from '@/Components/Marketing/SiteNavbar';
import SiteFooter from '@/Components/Marketing/SiteFooter';

function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    useEffect(() => {
        if (!inView) return;
        const start = 0;
        const steps = 60;
        const increment = end / steps;
        let current = start;
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) { setCount(end); clearInterval(timer); }
            else setCount(Math.floor(current));
        }, (duration * 1000) / steps);
        return () => clearInterval(timer);
    }, [inView, end, duration]);
    return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const sectionTitle = 'font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-gray-900 dark:text-white';
const eyebrow = 'text-blue-600 dark:text-blue-400 text-sm font-semibold mb-3';
const card = 'bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow';

function FeatureCard({ icon, title, desc, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className={`${card} p-6`}
        >
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                {icon}
            </div>
            <h3 className="font-display font-semibold text-gray-900 dark:text-white text-lg mb-2">{title}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
        </motion.div>
    );
}

function StepCard({ number, title, desc, icon, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="flex flex-col items-center text-center relative"
        >
            <div className="relative mb-4">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-sm">
                    {icon}
                </div>
                <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-blue-600 font-display font-semibold tabular-nums text-xs flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-none">
                    {number}
                </div>
            </div>
            <h3 className="font-display font-semibold text-gray-900 dark:text-white text-lg mb-2">{title}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{desc}</p>
        </motion.div>
    );
}

const PROGRAMS = [
    { name: 'Access Bank', type: 'Bug Bounty', bounty: '₦50,000 – ₦2,000,000', logo: '🏦', researchers: 124, reports: 47 },
    { name: 'Flutterwave', type: 'VDP', bounty: '₦100,000 – ₦5,000,000', logo: '💳', researchers: 89, reports: 32 },
    { name: 'Paystack', type: 'Bug Bounty', bounty: '₦75,000 – ₦3,000,000', logo: '💰', researchers: 210, reports: 83 },
    { name: 'Kuda Bank', type: 'Bug Bounty', bounty: '₦25,000 – ₦1,500,000', logo: '📱', researchers: 67, reports: 28 },
];

const TESTIMONIALS = [
    { name: 'Chukwuemeka O.', role: 'Security Researcher', location: 'Lagos', quote: 'I earned over ₦4.5 million in my first year on Bluestrike. The platform makes it easy to find programs and get paid fast.', stars: 5 },
    { name: 'Amina B.', role: 'Penetration Tester', location: 'Abuja', quote: 'Finally, a bug bounty platform that understands the African market. Paystack integration means I get my money instantly.', stars: 5 },
    { name: 'Olumide F.', role: 'CISO at FinTech startup', location: 'Ibadan', quote: 'We found 12 critical vulnerabilities within 3 weeks of launching our program. Bluestrike researchers are world-class.', stars: 5 },
];

export default function Welcome() {
    const [activeTab, setActiveTab] = useState('researcher');

    return (
        <>
            <Head>
                <title>Bluestrike — Africa's Premier Bug Bounty Platform</title>
                <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
                <link rel="manifest" href="/site.webmanifest" />
            </Head>

            <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
                <SiteNavbar />

                {/* ── HERO ── */}
                <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-blue-950/40 dark:via-gray-900 dark:to-emerald-950/40">
                    <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 dark:bg-blue-900 rounded-full opacity-40 blur-3xl pointer-events-none" />
                    <div className="absolute bottom-10 left-0 w-72 h-72 bg-emerald-100 dark:bg-emerald-900 rounded-full opacity-30 blur-3xl pointer-events-none" />

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.7 }}
                            className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-tight text-gray-900 dark:text-white mb-6"
                        >
                            Find Bugs.{' '}
                            <span className="text-blue-600">Secure Africa.</span>
                            <br />Get Paid in{' '}
                            <span className="text-emerald-600 dark:text-emerald-500">Naira.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25, duration: 0.6 }}
                            className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto mb-10"
                        >
                            Bluestrike connects Africa's top security researchers with companies that need them most.
                            Ethical hacking, responsible disclosure, instant Naira payouts.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link
                                href="/register"
                                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 dark:shadow-none hover:-translate-y-0.5"
                            >
                                Start Hunting
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/programs"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-gray-700 dark:text-gray-200 font-semibold px-8 py-3.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300 transition-all hover:-translate-y-0.5"
                            >
                                <Search size={18} />
                                Browse Programs
                            </Link>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto"
                        >
                            {[
                                { value: 500, suffix: '+', label: 'Researchers' },
                                { value: 120, suffix: '+', label: 'Programs' },
                                { value: 2800, suffix: '+', label: 'Vulnerabilities Found' },
                                { value: 85, prefix: '₦', suffix: 'M+', label: 'Bounties Paid' },
                            ].map((s, i) => (
                                <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl px-6 py-5 shadow-md border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow">
                                    <p className="font-display text-3xl font-semibold tabular-nums text-blue-600 mb-1">
                                        <AnimatedCounter end={s.value} suffix={s.suffix} prefix={s.prefix || ''} />
                                    </p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{s.label}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* ── TRUST BAR ── */}
                <div className="border-y border-gray-100 dark:border-gray-800 py-8 bg-white dark:bg-gray-900">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <p className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 mb-6">
                            Trusted by leading Nigerian & African companies
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
                            {['Access Bank', 'Flutterwave', 'Paystack', 'Kuda', 'Interswitch', 'MTN Nigeria', 'Opay'].map(c => (
                                <span key={c} className="font-display text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors font-semibold text-base">
                                    {c}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── FEATURED PROGRAMS ── */}
                <section className="py-20 bg-gray-50 dark:bg-gray-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-end justify-between gap-4 mb-10">
                            <div>
                                <motion.h2
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className={sectionTitle}
                                >
                                    Featured Programs
                                </motion.h2>
                                <p className="text-gray-500 dark:text-gray-400 mt-2">Active bug bounty programs accepting submissions</p>
                            </div>
                            <Link href="/programs" className="flex-shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                                View all <ChevronRight size={16} />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {PROGRAMS.map((p, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`${card} p-6 cursor-pointer`}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-2xl">
                                            {p.logo}
                                        </div>
                                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                                            p.type === 'Bug Bounty'
                                                ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                                                : 'bg-violet-50 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300'
                                        }`}>{p.type}</span>
                                    </div>
                                    <h3 className="font-display font-semibold text-gray-900 dark:text-white text-lg mb-1">{p.name}</h3>
                                    <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold tabular-nums mb-4">{p.bounty}</p>
                                    <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-800">
                                        <span className="flex items-center gap-1"><Users size={12} />{p.researchers} researchers</span>
                                        <span className="flex items-center gap-1"><FileText size={12} />{p.reports} reports</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── HOW IT WORKS ── */}
                <section id="how-it-works" className="py-20 bg-white dark:bg-gray-900">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-10">
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className={eyebrow}
                            >
                                How it works
                            </motion.p>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={sectionTitle}
                            >
                                Simple. Secure. Rewarding.
                            </motion.h2>
                        </div>

                        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 max-w-xs mx-auto mb-14">
                            {['researcher', 'organization'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
                                        activeTab === tab
                                            ? 'bg-white dark:bg-gray-900 text-blue-700 dark:text-blue-300 shadow-sm'
                                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                    }`}
                                >
                                    {tab === 'researcher' ? 'Researcher' : 'Organization'}
                                </button>
                            ))}
                        </div>

                        {activeTab === 'researcher' ? (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto relative">
                                <div className="hidden md:block absolute top-8 left-[16.66%] right-[16.66%] h-0.5 bg-blue-100 dark:bg-blue-900/50" />
                                <StepCard number="1" icon={<Search size={26} />} title="Find a Program" desc="Browse bug bounty programs from top Nigerian and African companies. Filter by reward, type, and scope." delay={0} />
                                <StepCard number="2" icon={<Bug size={26} />} title="Hunt & Report" desc="Find vulnerabilities, write a detailed report with CVSS score, PoC, and steps to reproduce." delay={0.1} />
                                <StepCard number="3" icon={<CreditCard size={26} />} title="Get Paid Fast" desc="Receive your bounty in Naira via Paystack directly to your bank account — no delays, no hassle." delay={0.2} />
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto relative">
                                <div className="hidden md:block absolute top-8 left-[16.66%] right-[16.66%] h-0.5 bg-blue-100 dark:bg-blue-900/50" />
                                <StepCard number="1" icon={<Building2 size={26} />} title="Create Your Program" desc="Set up your bug bounty or VDP program in minutes. Define scope, bounty ranges, and policies." delay={0} />
                                <StepCard number="2" icon={<Users size={26} />} title="Researchers Hunt" desc="Africa's top security researchers find and report vulnerabilities in your systems responsibly." delay={0.1} />
                                <StepCard number="3" icon={<Shield size={26} />} title="Triage & Fix" desc="Review reports, award bounties, and track fixes. Our analyst team can assist with triage." delay={0.2} />
                            </div>
                        )}
                    </div>
                </section>

                {/* ── WHY BLUESTRIKE ── */}
                <section className="py-20 bg-gray-50 dark:bg-gray-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className={eyebrow}
                            >
                                Why Bluestrike
                            </motion.p>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={`${sectionTitle} mb-4`}
                            >
                                Built for Africa, by Africa
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto"
                            >
                                Unlike global platforms, Bluestrike is designed specifically for the African cybersecurity ecosystem
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            <FeatureCard
                                icon={<DollarSign size={22} />}
                                title="Naira Payouts via Paystack"
                                desc="Get paid directly in NGN to your Nigerian bank account. No USD conversion hassle, no international wire fees."
                                delay={0}
                            />
                            <FeatureCard
                                icon={<Globe size={22} />}
                                title="Africa-Focused Programs"
                                desc="Programs from top Nigerian banks, fintechs, and enterprises that understand the African threat landscape."
                                delay={0.05}
                            />
                            <FeatureCard
                                icon={<Zap size={22} />}
                                title="Fast Triage SLA"
                                desc="Guaranteed response within 48 hours. Organizations commit to triage SLAs when they join Bluestrike."
                                delay={0.1}
                            />
                            <FeatureCard
                                icon={<Target size={22} />}
                                title="CVSS 3.1 Scoring"
                                desc="Built-in CVSS calculator ensures fair, standardized severity scoring for every vulnerability report."
                                delay={0.15}
                            />
                            <FeatureCard
                                icon={<Award size={22} />}
                                title="Reputation & Leaderboards"
                                desc="Build your security career with reputation points. Top hunters get featured and invited to private programs."
                                delay={0.2}
                            />
                            <FeatureCard
                                icon={<Code2 size={22} />}
                                title="Analyst Support"
                                desc="Our in-house security analysts assist with complex triage, reducing the burden on your security team."
                                delay={0.25}
                            />
                        </div>
                    </div>
                </section>

                {/* ── TESTIMONIALS ── */}
                <section className="py-20 bg-white dark:bg-gray-900">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={sectionTitle}
                            >
                                What researchers say
                            </motion.h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {TESTIMONIALS.map((t, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow flex flex-col"
                                >
                                    <div className="flex gap-0.5 mb-3">
                                        {Array(t.stars).fill(0).map((_, j) => (
                                            <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                                        ))}
                                    </div>
                                    <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed italic flex-1 mb-5">"{t.quote}"</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                                            {t.name[0]}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{t.role} · {t.location}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── DUAL CTA ── */}
                <section className="py-20 bg-gray-50 dark:bg-gray-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative overflow-hidden rounded-3xl bg-blue-600 p-8 md:p-10 text-white"
                            >
                                <div className="absolute -top-16 -right-16 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                                <Shield size={36} className="text-white/60 mb-4" />
                                <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] mb-2">For Researchers</h3>
                                <p className="text-blue-100 mb-6">Join Africa's elite security researchers. Find vulnerabilities, build reputation, earn Naira.</p>
                                <ul className="space-y-2 mb-8">
                                    {['₦25K–₦5M bounties per report', 'CVSS-based fair scoring', 'Instant Paystack payouts', 'Private program invitations'].map(f => (
                                        <li key={f} className="flex items-center gap-2 text-sm text-blue-50">
                                            <CheckCircle size={15} className="text-blue-200 flex-shrink-0" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/register"
                                    className="relative inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
                                >
                                    Start Hunting <ArrowRight size={16} />
                                </Link>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative overflow-hidden rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm p-8 md:p-10"
                            >
                                <Building2 size={36} className="text-gray-400 dark:text-gray-500 mb-4" />
                                <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-gray-900 dark:text-white mb-2">For Organizations</h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-6">Crowdsource security testing from Africa's best researchers. Affordable, flexible, effective.</p>
                                <ul className="space-y-2 mb-8">
                                    {['Pay only for valid bugs', '48-hour triage SLA', 'Analyst-assisted review', 'Public & private programs'].map(f => (
                                        <li key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                                            <CheckCircle size={15} className="text-blue-500 flex-shrink-0" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/register"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                                >
                                    Launch a Program <ArrowRight size={16} />
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* ── FINAL CTA ── */}
                <section className="py-20 bg-gradient-to-br from-blue-700 to-emerald-800 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500 rounded-full opacity-10 blur-3xl pointer-events-none" />
                    <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-medium mb-6">
                                <TrendingUp size={12} /> Growing 40% month-over-month
                            </div>
                            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white mb-4">
                                Africa's cybersecurity starts here.
                            </h2>
                            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
                                Join 500+ researchers and 120+ companies making the African internet safer.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link
                                    href="/register"
                                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-blue-700 dark:bg-gray-900 dark:text-blue-400 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
                                >
                                    Create Free Account
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    href="/programs"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-all"
                                >
                                    Browse Programs
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <SiteFooter />
            </div>
        </>
    );
}
