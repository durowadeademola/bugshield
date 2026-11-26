import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="bs-page-title">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bs-card overflow-hidden">
                        <div className="p-6 text-ink">
                            Welcome!
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
