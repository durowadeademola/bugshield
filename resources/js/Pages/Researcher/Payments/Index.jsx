import { useState, useEffect } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import StatusBadge from '@/Components/StatusBadge';
import SeverityBadge from '@/Components/SeverityBadge';
import {
    DollarSign, Landmark, ChevronDown,
    CheckCircle, AlertCircle, Trash2, Plus, Loader2, ShieldCheck
} from 'lucide-react';

function AccountCard({ account, onRemove }) {
    const masked = account.account_number.slice(0, 3) + '****' + account.account_number.slice(-3);
    return (
        <div className="flex items-center justify-between gap-4 rounded-lg p-4 shadow-[0_0_0_1px_rgb(var(--bs-line))]">
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-surface-muted">
                    <Landmark size={18} className="text-ink-muted" />
                </div>
                <div>
                    <p className="font-medium text-ink">{account.account_name}</p>
                    <p className="text-sm text-ink-muted">{account.bank_name} &middot; <span className="tabular-nums">{masked}</span></p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="bs-badge bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <ShieldCheck size={13} /> Verified
                </span>
                <button
                    onClick={onRemove}
                    className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-400/10 dark:hover:text-red-400"
                    title="Remove account"
                >
                    <Trash2 size={15} />
                </button>
            </div>
        </div>
    );
}

function AddAccountForm({ onSuccess }) {
    const [banks, setBanks]           = useState([]);
    const [bankCode, setBankCode]     = useState('');
    const [bankName, setBankName]     = useState('');
    const [accNumber, setAccNumber]   = useState('');
    const [accName, setAccName]       = useState('');
    const [verifying, setVerifying]   = useState(false);
    const [verifyErr, setVerifyErr]   = useState('');
    const [saving, setSaving]         = useState(false);
    const [bankSearch, setBankSearch] = useState('');
    const [dropOpen, setDropOpen]     = useState(false);

    useEffect(() => {
        fetch('/researcher/banks')
            .then(r => r.json())
            .then(data => setBanks(Array.isArray(data) ? data : []))
            .catch(() => {});
    }, []);

    const filteredBanks = banks.filter(b =>
        b.name.toLowerCase().includes(bankSearch.toLowerCase())
    );

    const selectBank = (bank) => {
        setBankCode(bank.code);
        setBankName(bank.name);
        setBankSearch(bank.name);
        setDropOpen(false);
        setAccName('');
        setVerifyErr('');
    };

    const handleVerify = async () => {
        if (!bankCode || accNumber.length !== 10) {
            setVerifyErr('Select a bank and enter a valid 10-digit account number.');
            return;
        }
        setVerifying(true);
        setVerifyErr('');
        setAccName('');
        try {
            const res = await fetch('/researcher/verify-account', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content ?? '',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({ account_number: accNumber, bank_code: bankCode }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message ?? 'Verification failed');
            setAccName(data.account_name);
        } catch (e) {
            setVerifyErr(e.message);
        } finally {
            setVerifying(false);
        }
    };

    const handleSave = () => {
        if (!accName) return;
        setSaving(true);
        router.post('/researcher/accounts', {
            account_number: accNumber,
            account_name: accName,
            bank_name: bankName,
            bank_code: bankCode,
        }, {
            preserveScroll: true,
            onFinish: () => setSaving(false),
        });
    };

    return (
        <div className="space-y-4">
            {/* Bank picker */}
            <div>
                <label className="bs-label">Bank</label>
                <div className="relative">
                    <input
                        type="text"
                        value={bankSearch}
                        onChange={e => { setBankSearch(e.target.value); setDropOpen(true); setAccName(''); setVerifyErr(''); }}
                        onFocus={() => setDropOpen(true)}
                        placeholder="Search bank..."
                        className="bs-input pr-9"
                    />
                    <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted" />
                    {dropOpen && filteredBanks.length > 0 && (
                        <div className="absolute z-20 mt-1 max-h-48 w-full overflow-y-auto rounded-lg bg-surface py-1 shadow-pop">
                            {filteredBanks.map(b => (
                                <button
                                    key={b.code}
                                    type="button"
                                    onMouseDown={() => selectBank(b)}
                                    className="w-full px-3.5 py-2 text-left text-sm text-ink hover:bg-surface-muted"
                                >
                                    {b.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Account number */}
            <div>
                <label className="bs-label">Account Number</label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        maxLength={10}
                        value={accNumber}
                        onChange={e => { setAccNumber(e.target.value.replace(/\D/g, '')); setAccName(''); setVerifyErr(''); }}
                        placeholder="10-digit account number"
                        className="bs-input flex-1 tabular-nums"
                    />
                    <button
                        type="button"
                        onClick={handleVerify}
                        disabled={verifying || accNumber.length !== 10 || !bankCode}
                        className="bs-btn-secondary"
                    >
                        {verifying ? <Loader2 size={14} className="animate-spin" /> : null}
                        Verify
                    </button>
                </div>
            </div>

            {/* Verified account name */}
            {accName && (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3.5 py-2.5 dark:bg-emerald-400/10">
                    <CheckCircle size={15} className="flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">{accName}</p>
                </div>
            )}

            {verifyErr && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-2.5 dark:bg-red-400/10">
                    <AlertCircle size={15} className="flex-shrink-0 text-red-600 dark:text-red-400" />
                    <p className="text-sm text-red-700 dark:text-red-300">{verifyErr}</p>
                </div>
            )}

            <button
                type="button"
                onClick={handleSave}
                disabled={!accName || saving}
                className="bs-btn-primary w-full"
            >
                {saving ? <Loader2 size={14} className="animate-spin" /> : null}
                Save Bank Account
            </button>
        </div>
    );
}

export default function PaymentsIndex({ bounties, totalEarned, pendingAmount, account }) {
    const list     = bounties?.data || [];
    const { flash } = usePage().props;
    const [showForm, setShowForm] = useState(false);

    const removeAccount = (id) => {
        if (!confirm('Remove this bank account?')) return;
        router.delete(`/researcher/accounts/${id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Payments & Earnings" />
            <DashboardLayout
                title="Payments & Earnings"
                subtitle="Track your bounty payments and manage your payout account."
            >
                {flash?.success && (
                    <div className="mb-6 flex items-center gap-2 rounded-card bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                        <CheckCircle size={15} className="flex-shrink-0" /> {flash.success}
                    </div>
                )}

                {/* Earnings Summary */}
                <div className="bs-kpis mb-6 grid-cols-1 sm:grid-cols-3">
                    <div className="bs-kpi">
                        <p className="bs-kpi-label">Total Earned</p>
                        <p className="bs-kpi-value">₦{Number(totalEarned || 0).toLocaleString()}</p>
                    </div>
                    <div className="bs-kpi">
                        <p className="bs-kpi-label">Pending</p>
                        <p className="bs-kpi-value">₦{Number(pendingAmount || 0).toLocaleString()}</p>
                    </div>
                    <div className="bs-kpi">
                        <p className="bs-kpi-label">Total Bounties</p>
                        <p className="bs-kpi-value">{bounties?.total ?? list.length}</p>
                    </div>
                </div>

                {/* Bank Account */}
                <div className="bs-card mb-6 overflow-hidden">
                    <div className="bs-card-header">
                        <div>
                            <h2 className="bs-card-title">Payout Account</h2>
                        </div>
                        {!account && !showForm && (
                            <button
                                onClick={() => setShowForm(true)}
                                className="bs-btn-secondary px-3 py-1.5"
                            >
                                <Plus size={15} /> Add Account
                            </button>
                        )}
                    </div>

                    <div className="px-6 py-5">
                    {account ? (
                        <AccountCard account={account} onRemove={() => removeAccount(account.id)} />
                    ) : showForm ? (
                        <AddAccountForm onSuccess={() => setShowForm(false)} />
                    ) : (
                        <div className="rounded-lg border border-dashed border-line-input py-8 text-center">
                            <Landmark size={24} className="mx-auto mb-2 text-ink-muted" />
                            <p className="text-sm font-medium text-ink">No payout account added yet.</p>
                            <p className="mt-0.5 text-sm text-ink-muted">Add your bank account to receive bounty payouts automatically.</p>
                        </div>
                    )}
                    </div>
                </div>

                {/* Payment History */}
                <div className="bs-card overflow-hidden">
                    <div className="bs-card-header">
                        <h2 className="bs-card-title">Payment History</h2>
                    </div>
                    {list.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <DollarSign size={28} className="mx-auto mb-3 text-ink-muted" />
                            <p className="text-sm text-ink-muted">No payments yet. Submit reports to earn bounties!</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="bs-table">
                                <thead>
                                    <tr>
                                        <th>Report</th>
                                        <th>Program</th>
                                        <th>Severity</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {list.map(bounty => (
                                        <tr key={bounty.id}>
                                            <td className="font-medium">{bounty.report?.title}</td>
                                            <td className="!text-ink-muted">{bounty.program?.title}</td>
                                            <td><SeverityBadge severity={bounty.report?.severity} /></td>
                                            <td className="font-medium tabular-nums">₦{Number(bounty.amount).toLocaleString()}</td>
                                            <td><StatusBadge status={bounty.status} /></td>
                                            <td className="whitespace-nowrap text-sm !text-ink-muted">{new Date(bounty.created_at).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </DashboardLayout>
        </>
    );
}
