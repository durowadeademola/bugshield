import { Head, usePage } from '@inertiajs/react';
import SiteNavbar from '@/Components/Marketing/SiteNavbar';
import SiteFooter from '@/Components/Marketing/SiteFooter';

/**
 * Shared shell for the simple public pages (Company, Terms, Privacy, …):
 * marketing navbar, a light hero header with the page title, a content area
 * and the dark footer. Light by default; dark via the `dark` class.
 */
export default function MarketingPage({ title, eyebrow, subtitle, children }) {
    const { user } = usePage().props;

    return (
        <>
            <Head title={title ? `${title} — Bluestrike` : 'Bluestrike'} />
            <div className="flex min-h-screen flex-col bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
                <SiteNavbar />

                <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50 pb-16 pt-32 dark:from-blue-950/40 dark:via-gray-900 dark:to-emerald-950/40">
                    <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-blue-100 opacity-40 blur-3xl dark:bg-blue-900" />
                    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {eyebrow && <p className="mb-3 text-sm font-semibold text-blue-600 dark:text-blue-400">{eyebrow}</p>}
                        <h1 className="font-display text-4xl font-medium leading-tight tracking-[-0.02em] text-gray-900 dark:text-white sm:text-5xl">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">{subtitle}</p>
                        )}
                        {user?.name && (
                            <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400">{user.name}</p>
                        )}
                    </div>
                </section>

                <main className="flex-1 bg-gray-50 py-16 dark:bg-gray-950">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {children ?? (
                            <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <p className="text-gray-500 dark:text-gray-400">Content for this page is coming soon.</p>
                            </div>
                        )}
                    </div>
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
