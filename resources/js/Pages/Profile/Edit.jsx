import { Head, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import EmailTwoFactorSetting from './Partials/EmailTwoFactorSetting';
import TotpTwoFactorSetting from './Partials/TotpTwoFactorSetting';
import KYCForm from './Partials/KYCForm';

export default function Edit({ mustVerifyEmail, status }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    return (
        <>
            <Head title="Profile Settings" />
            <DashboardLayout
                title="Profile"
                subtitle="Manage your account details, password and sign-in security."
            >
                <div className="space-y-6">
                    {/* Identity summary */}
                    <div className="bs-card flex items-center gap-4 px-6 py-5">
                        <div className="bs-avatar h-14 w-14 text-lg">
                            {user?.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-[1.05rem] font-semibold text-ink">{user?.name}</p>
                            {user?.email && <p className="truncate text-sm text-ink-muted">{user.email}</p>}
                        </div>
                    </div>

                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                        className="max-w-2xl"
                    />

                    <UpdatePasswordForm className="max-w-2xl" />

                    {/* Two Factor Authentication Section */}
                    <section className="bs-card">
                        <header className="bs-card-header">
                            <div>
                                <h2 className="bs-card-title">Two-factor authentication</h2>
                                <p className="bs-card-desc">
                                    Add a second step to your sign-in with an email code or an authenticator app.
                                </p>
                            </div>
                        </header>

                        <div className="divide-y divide-line">
                            <div className="px-6 py-5">
                                <h3 className="mb-4 font-sans text-[0.95rem] font-semibold tracking-normal text-ink">Email code</h3>
                                <EmailTwoFactorSetting user={user} />
                            </div>

                            <div className="px-6 py-5">
                                <h3 className="mb-4 font-sans text-[0.95rem] font-semibold tracking-normal text-ink">Authenticator app</h3>
                                <TotpTwoFactorSetting />
                            </div>
                        </div>
                    </section>

                    {/* KYC Form Information */}
                    <KYCForm className="max-w-2xl" />

                    {/* Delete Account Section */}
                    <DeleteUserForm className="max-w-2xl" />
                </div>
            </DashboardLayout>
        </>
    );
}
