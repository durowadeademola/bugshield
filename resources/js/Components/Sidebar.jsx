import { useEffect, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
    LayoutDashboard, Shield, FileText, Users, Settings,
    Trophy, Search, Wallet, ChevronDown, Bug, Building2,
    PanelLeftClose, PanelLeftOpen, X, LogOut, UserRound, ChevronsUpDown,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Dialogue from '@/Components/Dialogue';

export function userIdentity(user) {
    const roles = user?.roles || [];
    let name = user?.name ?? 'User';
    let role = 'Member';

    if (roles.includes('organization')) {
        name = user?.organization?.name ?? name;
        role = 'Organization';
    } else if (roles.includes('researcher')) {
        name = `${user?.researcher?.first_name ?? ''} ${user?.researcher?.last_name ?? ''}`.trim() || name;
        role = 'Researcher';
    } else if (roles.includes('analyst')) {
        name = user?.analyst?.first_name || name;
        role = 'Analyst';
    } else if (roles.includes('team')) {
        name = user?.team?.first_name || name;
        role = 'Team member';
    }

    const initials = name.split(' ').filter(Boolean).map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'U';
    return { name, role, initials };
}

// Sidebar footer: avatar + name; opens upward into Profile / Log out
// (log out asks for confirmation first, as in Blueflow).
function UserMenu({ user, isCollapsed }) {
    const [open, setOpen] = useState(false);
    const [confirmLogout, setConfirmLogout] = useState(false);
    const ref = useRef(null);
    const { name, role, initials } = userIdentity(user);

    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <div ref={ref} className="relative flex-shrink-0 border-t border-line p-3">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                title={isCollapsed ? `${name} · ${role}` : undefined}
                className={`flex w-full items-center gap-3 rounded-lg p-1.5 text-left transition-colors hover:bg-surface-muted ${isCollapsed ? 'justify-center' : ''}`}
            >
                <span className="bs-avatar h-9 w-9">{initials}</span>
                {!isCollapsed && (
                    <>
                        <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-ink">{name}</span>
                            <span className="block truncate text-xs text-ink-muted">{role}</span>
                        </span>
                        <ChevronsUpDown size={15} className="flex-shrink-0 text-ink-muted" />
                    </>
                )}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.14 }}
                        className={`absolute bottom-full z-50 mb-1 w-60 overflow-hidden rounded-[0.625rem] bg-surface py-1 shadow-pop ${isCollapsed ? 'left-3' : 'left-3 right-3 w-auto'}`}
                    >
                        <div className="border-b border-line px-4 py-3">
                            <p className="truncate text-sm font-semibold text-ink">{name}</p>
                            <p className="truncate text-xs text-ink-muted">{user?.email}</p>
                        </div>
                        <Link
                            href="/profile"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink hover:bg-surface-muted"
                        >
                            <UserRound size={16} className="text-ink-muted" /> Profile &amp; settings
                        </Link>
                        <button
                            type="button"
                            onClick={() => { setOpen(false); setConfirmLogout(true); }}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-surface-muted dark:text-red-400"
                        >
                            <LogOut size={16} /> Log out
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <Dialogue
                isOpen={confirmLogout}
                onClose={() => setConfirmLogout(false)}
                type="confirm"
                title="Log out?"
                message="You'll need to sign in again to get back in."
                confirmText="Log out"
                onConfirm={() => router.post('/logout')}
            />
        </div>
    );
}

// Blueflow-style navigation: one flat list (no section headings), a hairline
// after the first item to set the overview apart, quiet slate labels, and a
// soft grey fill + semibold label on the active item.

function NavItem({ href, icon: Icon, label, isCollapsed, active, onNavigate }) {
    return (
        <Link
            href={href}
            onClick={onNavigate}
            title={isCollapsed ? label : undefined}
            className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] transition-colors duration-150
                ${active
                    ? 'bg-surface-muted font-semibold text-ink'
                    : 'font-medium text-slate-700 hover:bg-surface-muted dark:text-slate-300'}
                ${isCollapsed ? 'justify-center' : ''}`}
        >
            <Icon size={18} className={`flex-shrink-0 ${active ? 'text-ink' : 'text-ink-muted'}`} />
            {!isCollapsed && <span className="truncate">{label}</span>}
        </Link>
    );
}

function NavGroup({ icon: Icon, label, items, isCollapsed, active, onNavigate }) {
    const [open, setOpen] = useState(active);

    if (isCollapsed) {
        // Collapsed rail: the group's first link stands in for the whole group.
        return <NavItem href={items[0].href} icon={Icon} label={label} isCollapsed active={active} onNavigate={onNavigate} />;
    }

    return (
        <div>
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] transition-colors hover:bg-surface-muted
                    ${active ? 'font-semibold text-ink' : 'font-medium text-slate-700 dark:text-slate-300'}`}
            >
                <Icon size={18} className={`flex-shrink-0 ${active ? 'text-ink' : 'text-ink-muted'}`} />
                <span className="flex-1 truncate text-left">{label}</span>
                <ChevronDown size={15} className={`flex-shrink-0 text-ink-muted transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                    >
                        <div className="mb-1 ml-[1.35rem] mt-0.5 space-y-0.5 border-l border-line pl-3">
                            {items.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={onNavigate}
                                    className={`block rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                                        item.active
                                            ? 'bg-surface-muted font-semibold text-ink'
                                            : 'text-ink-muted hover:text-ink'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function buildNavigation(roles, is) {
    const settings = { href: '/profile', icon: Settings, label: 'Settings' };
    const securityPrograms = [
        { href: '/org/security/bug-bounty', label: 'Bug Bounty' },
        { href: '/org/security/disclosure', label: 'VDP' },
        { href: '/org/security/pentest', label: 'Pentest' },
    ];

    if (roles.includes('organization')) {
        return [
            { href: '/org/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            {
                icon: Shield, label: 'Programs',
                items: [{ href: '/org/programs', label: 'All Programs' }, ...securityPrograms],
            },
            { href: '/org/reports', icon: FileText, label: 'Reports' },
            { href: '/team/dashboard', icon: Users, label: 'Team' },
            { href: '/org/onboarding', icon: Building2, label: 'Organization profile' },
            settings,
        ];
    }
    if (roles.includes('researcher')) {
        return [
            { href: '/researcher/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { href: '/researcher/programs', icon: Search, label: 'Programs' },
            { href: '/researcher/submissions', icon: Bug, label: 'Submissions' },
            { href: '/researcher/payments', icon: Wallet, label: 'Payments' },
            { href: '/researcher/leaderboards', icon: Trophy, label: 'Leaderboard' },
            settings,
        ];
    }
    if (roles.includes('analyst')) {
        return [
            { href: '/analyst/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { href: '/analyst/programs', icon: Shield, label: 'Programs' },
            { href: '/analyst/reports', icon: FileText, label: 'Reports' },
            settings,
        ];
    }
    if (roles.includes('team')) {
        return [
            { href: '/team/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { href: '/org/reports', icon: FileText, label: 'Reports' },
            { icon: Shield, label: 'Programs', items: securityPrograms },
            settings,
        ];
    }
    return [settings];
}

export default function Sidebar({ isCollapsed, setIsCollapsed, mobileOpen, setMobileOpen }) {
    const { url, props } = usePage();
    const roles = props.auth?.user?.roles || [];

    const is = (path) => url === path || url.startsWith(path + '/') || url.startsWith(path + '?');
    const nav = buildNavigation(roles, is).map((entry) =>
        entry.items
            ? { ...entry, items: entry.items.map((i) => ({ ...i, active: is(i.href) })) }
            : entry,
    );

    const closeMobile = () => setMobileOpen(false);

    const renderNav = (collapsed) => (
        <nav className="flex-1 overflow-y-auto p-3">
            {nav.map((entry, index) => (
                <div
                    key={entry.label}
                    className={index === 0 ? 'mb-3 border-b border-line pb-3' : 'mt-0.5'}
                >
                    {entry.items ? (
                        <NavGroup
                            icon={entry.icon}
                            label={entry.label}
                            items={entry.items}
                            active={entry.items.some((i) => i.active)}
                            isCollapsed={collapsed}
                            onNavigate={closeMobile}
                        />
                    ) : (
                        <NavItem
                            href={entry.href}
                            icon={entry.icon}
                            label={entry.label}
                            active={is(entry.href)}
                            isCollapsed={collapsed}
                            onNavigate={closeMobile}
                        />
                    )}
                </div>
            ))}
        </nav>
    );

    const brand = (
        <Link href="/" className="bs-brand min-w-0">
            <img
                src="/images/bluestrike-logo.png"
                alt=""
                className="h-7 w-auto"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <span className="truncate">Bluestrike</span>
        </Link>
    );

    return (
        <>
            {/* Desktop: a white card floating on the canvas. */}
            <aside
                className={`m-3 mr-0 hidden flex-shrink-0 flex-col rounded-card bg-surface shadow-card transition-[width] duration-300 ease-in-out lg:flex
                    ${isCollapsed ? 'w-[72px]' : 'w-64'}`}
                style={{ height: 'calc(100dvh - 1.5rem)' }}
            >
                <div className={`flex h-16 flex-shrink-0 items-center px-4 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                    {!isCollapsed && brand}
                    <button
                        type="button"
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                        className="flex-shrink-0 rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
                    >
                        {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
                    </button>
                </div>
                {renderNav(isCollapsed)}
                <UserMenu user={props.auth?.user} isCollapsed={isCollapsed} />
            </aside>

            {/* Mobile: a flat drawer over a blurred overlay. */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            key="overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeMobile}
                            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
                        />
                        <motion.aside
                            key="drawer"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'tween', duration: 0.22 }}
                            className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-surface shadow-pop lg:hidden"
                        >
                            <div className="flex h-16 flex-shrink-0 items-center justify-between px-4">
                                {brand}
                                <button
                                    type="button"
                                    onClick={closeMobile}
                                    aria-label="Close menu"
                                    className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-muted hover:text-ink"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            {renderNav(false)}
                            <UserMenu user={props.auth?.user} isCollapsed={false} />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
