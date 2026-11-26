import { useState } from 'react';
import { usePage } from '@inertiajs/react';
import Sidebar from '@/Components/Sidebar';
import TopBar from '@/Components/TopBar';

/**
 * App shell for every signed-in role, styled after Blueflow's panel: a pale
 * blue-grey canvas, a white sidebar card floating on it (desktop) or a drawer
 * (mobile), and content sitting straight on the canvas in white cards.
 *
 * Optional `title`, `subtitle` and `actions` render the standard page header
 * (large display-font title, muted summary line, buttons on the right).
 */
export default function DashboardLayout({ children, title, subtitle, actions }) {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { auth } = usePage().props;

    return (
        <div className="flex h-screen overflow-hidden bg-canvas text-ink">
            <Sidebar
                isCollapsed={isSidebarCollapsed}
                setIsCollapsed={setIsSidebarCollapsed}
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />

            <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
                <div className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
                    <TopBar user={auth?.user} onOpenMenu={() => setMobileOpen(true)} />

                    <main className="pt-4">
                        {(title || actions) && (
                            <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                                <div className="min-w-0">
                                    {title && <h1 className="bs-page-title">{title}</h1>}
                                    {subtitle && <p className="bs-page-subtitle">{subtitle}</p>}
                                </div>
                                {actions && <div className="flex flex-shrink-0 flex-wrap items-center gap-2">{actions}</div>}
                            </header>
                        )}
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
