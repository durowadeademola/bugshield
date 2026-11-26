import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '@/Components/ThemeToggle';

const NAV_LINKS = [
    { label: 'Programs', href: '/programs' },
    { label: 'Researchers', href: '/researchers' },
    { label: 'Organizations', href: '/customers' },
    { label: 'Solutions', href: '/solution' },
];

// Send a signed-in user to the dashboard that matches their role.
function dashboardHref(user) {
    const roles = user?.roles || [];
    if (roles.includes('analyst')) return '/analyst/dashboard';
    if (roles.includes('researcher')) return '/researcher/dashboard';
    if (roles.includes('team')) return '/team/dashboard';
    return '/org/dashboard';
}

export function SiteLogo({ className = '', textClassName = 'text-gray-900 dark:text-white' }) {
    return (
        <Link href="/" className={`flex flex-shrink-0 items-center gap-2 ${className}`}>
            <img
                src="/images/bluestrike-logo.png"
                alt=""
                className="h-8 w-auto"
                onError={(e) => { e.target.style.display = 'none'; }}
            />
            <span className={`font-display text-lg font-semibold tracking-[-0.01em] ${textClassName}`}>
                Bluestrike
            </span>
        </Link>
    );
}

export default function SiteNavbar() {
    const { auth } = usePage().props;
    const user = auth?.user;
    const [mobileOpen, setMobileOpen] = useState(false);

    const linkClass =
        'px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-700 dark:hover:text-blue-300 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/40 transition-colors';

    return (
        <>
            <nav className="fixed left-0 right-0 top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/95">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <SiteLogo />

                        {/* Desktop nav */}
                        <div className="hidden items-center gap-1 md:flex">
                            {NAV_LINKS.map((item) => (
                                <Link key={item.href} href={item.href} className={linkClass}>
                                    {item.label}
                                </Link>
                            ))}
                        </div>

                        {/* Desktop auth */}
                        <div className="hidden items-center gap-3 md:flex">
                            <ThemeToggle />
                            {user ? (
                                <Link
                                    href={dashboardHref(user)}
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-blue-700 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-blue-300"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile: theme toggle + menu button */}
                        <div className="flex items-center gap-1 md:hidden">
                            <ThemeToggle />
                            <button
                                type="button"
                                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                onClick={() => setMobileOpen(!mobileOpen)}
                                aria-label="Toggle menu"
                                aria-expanded={mobileOpen}
                            >
                                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile menu — fixed below the 64px header */}
            {mobileOpen && (
                <div className="fixed left-0 right-0 top-16 z-40 h-[calc(100vh-4rem)] space-y-1 overflow-y-auto border-t border-gray-100 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-900 md:hidden">
                    {NAV_LINKS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`block ${linkClass}`}
                            onClick={() => setMobileOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <div className="flex flex-col gap-2 pt-3">
                        {user ? (
                            <Link
                                href={dashboardHref(user)}
                                className="block rounded-lg bg-blue-600 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
                                onClick={() => setMobileOpen(false)}
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="block rounded-lg border border-gray-200 py-2 text-center text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/register"
                                    className="block rounded-lg bg-blue-600 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
