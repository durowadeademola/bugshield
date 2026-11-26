import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Rocket, ArrowLeft } from 'lucide-react';

export default function ComingSoon({ feature, description }) {
    return (
        <>
            <Head title={feature} />
            <DashboardLayout>
                <div className="bs-card mt-4 flex flex-col items-center justify-center px-6 py-20">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted">
                        <Rocket size={28} className="text-ink-muted" />
                    </div>
                    <h1 className="bs-page-title mb-3 text-center">{feature}</h1>
                    <p className="mb-8 max-w-md text-center text-ink-muted">{description}</p>
                    <Link href="/org/dashboard" className="bs-btn-primary">
                        <ArrowLeft size={16} /> Back to Dashboard
                    </Link>
                </div>
            </DashboardLayout>
        </>
    );
}
