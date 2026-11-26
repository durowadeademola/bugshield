import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-canvas pt-6 text-ink sm:justify-center sm:pt-0">
            <Link href="/" className="bs-brand">
                <img
                    src="/images/bluestrike-logo.png"
                    alt=""
                    className="h-8 w-8 rounded-lg object-cover"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                Bluestrike
            </Link>

            <div className="mt-6 w-full overflow-hidden bg-surface px-6 py-6 shadow-card sm:max-w-md sm:rounded-card">
                {children}
            </div>
        </div>
    );
}
