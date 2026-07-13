import { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import {
    LayoutDashboard, Shield, FileText, Users, Settings,
    Trophy, Search, DollarSign, ChevronDown, ChevronRight,
    LogOut, Bug, Building2, PanelLeftClose, PanelLeftOpen
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

function NavItem({ href, icon, label, isCollapsed, active }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                ${active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }
                ${isCollapsed ? 'justify-center' : ''}
            `}
            title={isCollapsed ? label : undefined}
        >
            <span className="flex-shrink-0">{icon}</span>
            {!isCollapsed && <span className="truncate">{label}</span>}
        </Link>
    );
}

function NavGroup({ icon, label, children, isCollapsed, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);

    if (isCollapsed) {
        return (
            <button className="flex items-center justify-center w-full px-3 py-2.5 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-all">
                {icon}
            </button>
        );
    }

    return (
        <div>
            <button
                onClick={() => setOpen(o => !o)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-all"
            >
                <span className="flex-shrink-0">{icon}</span>
                <span className="flex-1 text-left truncate">{label}</span>
                <span className="flex-shrink-0 text-gray-400">
                    {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="ml-7 mt-0.5 mb-1 space-y-0.5 border-l-2 border-gray-100 dark:border-gray-800 pl-3">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function SubNavItem({ href, label, active }) {
    return (
        <Link
            href={href}
            className={`block py-1.5 px-2 text-sm rounded-lg transition-all ${
                active
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
        >
            {label}
        </Link>
    );
}

function SectionLabel({ label, isCollapsed }) {
    if (isCollapsed) return <div className="my-2 h-px bg-gray-100 dark:bg-gray-800" />;
    return (
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-600 px-3 pt-4 pb-1">
            {label}
        </p>
    );
}

export default function Sidebar({ user, isCollapsed, setIsCollapsed }) {
    const { url } = usePage();
    const roles = user?.roles || [];
    const isOrg        = roles.includes('organization');
    const isResearcher = roles.includes('researcher');
    const isAnalyst    = roles.includes('analyst');
    const isTeam       = roles.includes('team');

    const is = (path) => url === path || url.startsWith(path + '/') || url.startsWith(path + '?');

    const orgName      = user?.organization?.name ?? 'Organization';
    const resFirst     = user?.researcher?.first_name ?? '';
    const resLast      = user?.researcher?.last_name ?? '';
    const anaFirst     = user?.analyst?.first_name ?? '';
    const teamFirst    = user?.team?.first_name ?? '';

    let displayName = orgName;
    let displayRole = 'Organization';
    if (isResearcher) { displayName = `${resFirst} ${resLast}`.trim() || user?.name; displayRole = 'Researcher'; }
    if (isAnalyst)    { displayName = anaFirst || user?.name; displayRole = 'Analyst'; }
    if (isTeam)       { displayName = teamFirst || user?.name; displayRole = 'Team Member'; }

    const initials = displayName
        ? displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
        : 'U';

    return (
        <aside className={`flex flex-col h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out flex-shrink-0 ${isCollapsed ? 'w-[68px]' : 'w-56'}`}>

            {/* ── LOGO ── */}
            <div className={`flex items-center h-14 px-3 border-b border-gray-100 dark:border-gray-800 flex-shrink-0 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                {!isCollapsed && (
                    <Link href="/" className="flex items-center gap-2 min-w-0">
                        <img src="/images/bluestrike-logo.png" alt="Bluestrike" className="h-7 w-auto"
                            onError={e => { e.target.style.display = 'none'; }} />
                        <span className="font-bold text-[15px] bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Bluestrike
                        </span>
                    </Link>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0"
                >
                    {isCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
                </button>
            </div>

            {/* ── NAV ── */}
            <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5">

                {/* ORGANIZATION */}
                {isOrg && (<>
                    <SectionLabel label="Main" isCollapsed={isCollapsed} />
                    <NavItem href="/org/dashboard"     icon={<LayoutDashboard size={17} />} label="Overview"     isCollapsed={isCollapsed} active={is('/org/dashboard')} />

                    <SectionLabel label="Programs & Reports" isCollapsed={isCollapsed} />
                    <NavGroup
                        icon={<Shield size={17} />} label="Programs" isCollapsed={isCollapsed}
                        defaultOpen={url.includes('/org/programs') || url.includes('/org/security')}
                    >
                        <SubNavItem href="/org/programs"              label="All Programs"  active={is('/org/programs')} />
                        <SubNavItem href="/org/security/bug-bounty"   label="Bug Bounty"    active={is('/org/security/bug-bounty')} />
                        <SubNavItem href="/org/security/disclosure"   label="VDP"           active={is('/org/security/disclosure')} />
                        <SubNavItem href="/org/security/pentest"      label="Pentest"       active={is('/org/security/pentest')} />
                    </NavGroup>
                    <NavItem href="/org/reports"       icon={<FileText size={17} />}       label="Reports"      isCollapsed={isCollapsed} active={is('/org/reports')} />

                    <SectionLabel label="Organization" isCollapsed={isCollapsed} />
                    <NavItem href="/team/dashboard"    icon={<Users size={17} />}          label="Team"         isCollapsed={isCollapsed} active={is('/team/dashboard')} />
                    <NavItem href="/org/onboarding"    icon={<Building2 size={17} />}      label="Setup Profile" isCollapsed={isCollapsed} active={is('/org/onboarding')} />

                    <SectionLabel label="Account" isCollapsed={isCollapsed} />
                    <NavItem href="/profile"           icon={<Settings size={17} />}       label="Settings"     isCollapsed={isCollapsed} active={is('/profile')} />
                </>)}

                {/* RESEARCHER */}
                {isResearcher && (<>
                    <SectionLabel label="Main" isCollapsed={isCollapsed} />
                    <NavItem href="/researcher/dashboard"  icon={<LayoutDashboard size={17} />} label="Overview"      isCollapsed={isCollapsed} active={is('/researcher/dashboard')} />

                    <SectionLabel label="Bug Hunting" isCollapsed={isCollapsed} />
                    <NavItem href="/researcher/programs"   icon={<Search size={17} />}         label="Programs"      isCollapsed={isCollapsed} active={is('/researcher/programs')} />
                    <NavItem href="/researcher/submissions" icon={<Bug size={17} />}            label="Submissions"   isCollapsed={isCollapsed} active={is('/researcher/submissions')} />

                    <SectionLabel label="Earnings" isCollapsed={isCollapsed} />
                    <NavItem href="/researcher/payments"   icon={<DollarSign size={17} />}     label="Payments"      isCollapsed={isCollapsed} active={is('/researcher/payments')} />
                    <NavItem href="/researcher/leaderboards" icon={<Trophy size={17} />}       label="Leaderboard"   isCollapsed={isCollapsed} active={is('/researcher/leaderboards')} />

                    <SectionLabel label="Account" isCollapsed={isCollapsed} />
                    <NavItem href="/profile"               icon={<Settings size={17} />}       label="Settings"      isCollapsed={isCollapsed} active={is('/profile')} />
                </>)}

                {/* ANALYST */}
                {isAnalyst && (<>
                    <SectionLabel label="Main" isCollapsed={isCollapsed} />
                    <NavItem href="/analyst/dashboard" icon={<LayoutDashboard size={17} />} label="Overview"  isCollapsed={isCollapsed} active={is('/analyst/dashboard')} />

                    <SectionLabel label="Review" isCollapsed={isCollapsed} />
                    <NavItem href="/analyst/programs"  icon={<Shield size={17} />}         label="Programs"  isCollapsed={isCollapsed} active={is('/analyst/programs')} />
                    <NavItem href="/analyst/reports"   icon={<FileText size={17} />}       label="Reports"   isCollapsed={isCollapsed} active={is('/analyst/reports')} />

                    <SectionLabel label="Account" isCollapsed={isCollapsed} />
                    <NavItem href="/profile"           icon={<Settings size={17} />}       label="Settings"  isCollapsed={isCollapsed} active={is('/profile')} />
                </>)}

                {/* TEAM */}
                {isTeam && (<>
                    <SectionLabel label="Main" isCollapsed={isCollapsed} />
                    <NavItem href="/team/dashboard"      icon={<LayoutDashboard size={17} />} label="Overview"  isCollapsed={isCollapsed} active={is('/team/dashboard')} />

                    <SectionLabel label="Security" isCollapsed={isCollapsed} />
                    <NavItem href="/org/reports"         icon={<FileText size={17} />}       label="Reports"   isCollapsed={isCollapsed} active={is('/org/reports')} />
                    <NavGroup icon={<Shield size={17} />} label="Programs" isCollapsed={isCollapsed}>
                        <SubNavItem href="/org/security/bug-bounty" label="Bug Bounty" active={is('/org/security/bug-bounty')} />
                        <SubNavItem href="/org/security/disclosure" label="VDP"        active={is('/org/security/disclosure')} />
                        <SubNavItem href="/org/security/pentest"    label="Pentest"    active={is('/org/security/pentest')} />
                    </NavGroup>

                    <SectionLabel label="Account" isCollapsed={isCollapsed} />
                    <NavItem href="/profile"             icon={<Settings size={17} />}       label="Settings"  isCollapsed={isCollapsed} active={is('/profile')} />
                </>)}

            </nav>

            {/* ── USER FOOTER ── */}
            <div className="flex-shrink-0 border-t border-gray-100 dark:border-gray-800 p-2">
                {!isCollapsed ? (
                    <div className="group flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-default">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0">
                            {initials}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-semibold text-gray-900 dark:text-white truncate leading-tight">{displayName}</p>
                            <p className="text-[11px] text-gray-400 dark:text-gray-500 leading-tight">{displayRole}</p>
                        </div>
                        <button
                            onClick={() => router.post('/logout')}
                            title="Log out"
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                            <LogOut size={13} />
                        </button>
                    </div>
                ) : (
                    <div className="flex justify-center">
                        <div
                            className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white cursor-default"
                            title={`${displayName} · ${displayRole}`}
                        >
                            {initials}
                        </div>
                    </div>
                )}
            </div>
        </aside>
    );
}
