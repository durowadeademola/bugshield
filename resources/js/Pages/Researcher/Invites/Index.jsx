import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Mail } from 'lucide-react';

export default function InvitesIndex({ invites }) {
    return (
        <>
            <Head title="Program Invites" />
            <DashboardLayout
                title="Program Invites"
                subtitle="Private program invitations from organizations."
            >
                <div className="bs-card overflow-hidden">
                    {(!invites || invites.length === 0) ? (
                        <div className="px-6 py-16 text-center">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted">
                                <Mail size={22} className="text-ink-muted" />
                            </div>
                            <h3 className="mb-1 font-sans text-[1.05rem] font-semibold tracking-normal text-ink">No Invites Yet</h3>
                            <p className="mx-auto max-w-sm text-sm text-ink-muted">
                                Organizations can invite you to their private programs. Keep submitting quality reports to increase your chances of getting invited!
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-line">
                            {invites.map(invite => (
                                <div key={invite.id} className="flex items-center justify-between gap-4 px-6 py-3.5">
                                    <div className="min-w-0">
                                        <p className="truncate font-medium text-ink">{invite.program?.title}</p>
                                        <p className="text-sm text-ink-muted">{invite.organization?.name}</p>
                                    </div>
                                    <div className="flex flex-shrink-0 gap-2">
                                        <button className="bs-btn-primary px-3.5 py-1.5">Accept</button>
                                        <button className="bs-btn-secondary px-3.5 py-1.5">Decline</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </DashboardLayout>
        </>
    );
}
