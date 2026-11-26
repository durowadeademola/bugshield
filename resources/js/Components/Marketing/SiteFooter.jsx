import { Link } from '@inertiajs/react';
import { SiteLogo } from '@/Components/Marketing/SiteNavbar';

const FOOTER_LINKS = {
    Platform: [
        ['Programs', '/programs'],
        ['Leaderboard', '/researchers'],
        ['How it works', '/#how-it-works'],
    ],
    Company: [
        ['About', '/company'],
        ['Customers', '/customers'],
        ['Solutions', '/solution'],
    ],
    Legal: [
        ['Terms', '/terms'],
        ['Privacy', '/privacy'],
    ],
    Support: [
        ['Contact', '/contact'],
        ['Resources', '/resources'],
    ],
};

export default function SiteFooter() {
    return (
        <footer className="bg-gray-900 text-gray-400">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="mb-12 grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
                    {/* Brand column */}
                    <div className="col-span-2 sm:col-span-3 lg:col-span-1">
                        <SiteLogo className="mb-4" textClassName="text-white" />
                        <p className="text-sm leading-relaxed">Africa's Bug Bounty Platform</p>
                    </div>

                    {Object.entries(FOOTER_LINKS).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="mb-4 font-display text-sm font-semibold text-white">{title}</h4>
                            <ul className="space-y-2.5">
                                {links.map(([label, href]) => (
                                    <li key={href}>
                                        <Link href={href} className="text-sm transition-colors hover:text-blue-400">
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 sm:flex-row">
                    <p className="text-sm">© 2025 Bluestrike. Made in Nigeria 🇳🇬</p>
                    <div className="flex items-center gap-4 text-sm">
                        <Link href="/privacy" className="transition-colors hover:text-blue-400">Privacy</Link>
                        <Link href="/terms" className="transition-colors hover:text-blue-400">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
