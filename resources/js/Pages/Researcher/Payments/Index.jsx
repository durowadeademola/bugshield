import { useState, useEffect } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import StatusBadge from '@/Components/StatusBadge';
import SeverityBadge from '@/Components/SeverityBadge';
import {
    DollarSign, TrendingUp, Clock, Landmark, ChevronDown,
    CheckCircle, AlertCircle, Trash2, Plus, Loader2, ShieldCheck
} from 'lucide-react';

function AccountCard({ account, onRemove }) {
    const masked = account.account_number.slice(0, 3) + '****' + account.account_number.slice(-3);
    return (
        <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <Landmark size={18} className="text-white" />
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{account.account_name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{account.bank_name} &middot; {masked}</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                    <ShieldCheck size={13} /> Verified
                </span>
                <button
                    onClick={onRemove}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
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
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Bank</label>
                <div className="relative">
                    <input
                        type="text"
                        value={bankSearch}
                        onChange={e => { setBankSearch(e.target.value); setDropOpen(true); setAccName(''); setVerifyErr(''); }}
                        onFocus={() => setDropOpen(true)}
                        placeholder="Search bank..."
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    {dropOpen && filteredBanks.length > 0 && (
                        <div className="absolute z-20 w-full mt-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl max-h-48 overflow-y-auto">
                            {filteredBanks.map(b => (
                                <button
                                    key={b.code}
                                    type="button"
                                    onMouseDown={() => selectBank(b)}
                                    className="w-full text-left px-3 py-2 text-sm text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/20"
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
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Account Number</label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        maxLength={10}
                        value={accNumber}
                        onChange={e => { setAccNumber(e.target.value.replace(/\D/g, '')); setAccName(''); setVerifyErr(''); }}
                        placeholder="10-digit account number"
                        className="flex-1 px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="button"
                        onClick={handleVerify}
                        disabled={verifying || accNumber.length !== 10 || !bankCode}
                        className="px-4 py-2.5 rounded-xl text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 transition-colors flex items-center gap-2"
                    >
                        {verifying ? <Loader2 size={14} className="animate-spin" /> : null}
                        Verify
                    </button>
                </div>
            </div>

            {/* Verified account name */}
            {accName && (
                <div className="flex items-center gap-2 px-3 py-2.5 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                    <CheckCircle size={15} className="text-green-600 flex-shrink-0" />
                    <p className="text-sm font-semibold text-green-800 dark:text-green-300">{accName}</p>
                </div>
            )}

            {verifyErr && (
                <div className="flex items-center gap-2 px-3 py-2.5 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
                    <AlertCircle size={15} className="text-red-600 flex-shrink-0" />
                    <p className="text-sm text-red-700 dark:text-red-300">{verifyErr}</p>
                </div>
            )}

            <button
                type="button"
                onClick={handleSave}
                disabled={!accName || saving}
                className="w-full py-2.5 rounded-xl text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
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
            <DashboardLayout>
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payments & Earnings</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Track your bounty payments and manage your payout account.</p>
                </div>

                {flash?.success && (
                    <div className="mb-4 flex items-center gap-2 px-4 py-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl text-sm text-green-700 dark:text-green-300">
                        <CheckCircle size={15} className="flex-shrink-0" /> {flash.success}
                    </div>
                )}

                {/* Earnings Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white">
                        <div className="flex items-center gap-2 mb-1">
                            <DollarSign size={20} />
                            <span className="text-sm font-medium opacity-90">Total Earned</span>
                        </div>
                        <p className="text-3xl font-bold">₦{Number(totalEarned || 0).toLocaleString()}</p>
                    </div>
                    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
                        <div className="flex items-center gap-2 mb-1 text-yellow-600">
                            <Clock size={20} />
                            <span className="text-sm font-medium">Pending</span>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">₦{Number(pendingAmount || 0).toLocaleString()}</p>
                    </div>
                    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
                        <div className="flex items-center gap-2 mb-1 text-blue-600">
                            <TrendingUp size={20} />
                            <span className="text-sm font-medium">Total Bounties</span>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">{bounties?.total ?? list.length}</p>
                    </div>
                </div>

                {/* Bank Account */}
                <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Landmark size={17} className="text-blue-600" />
                            <h2 className="font-semibold text-gray-900 dark:text-white">Payout Account</h2>
                        </div>
                        {!account && !showForm && (
                            <button
                                onClick={() => setShowForm(true)}
                                className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
                            >
                                <Plus size={15} /> Add Account
                            </button>
                        )}
                    </div>

                    {account ? (
                        <AccountCard account={account} onRemove={() => removeAccount(account.id)} />
                    ) : showForm ? (
                        <AddAccountForm onSuccess={() => setShowForm(false)} />
                    ) : (
                        <div className="text-center py-6 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
                            <Landmark size={28} className="mx-auto text-gray-300 mb-2" />
                            <p className="text-sm text-gray-500 dark:text-gray-400">No payout account added yet.</p>
                            <p className="text-xs text-gray-400 mt-0.5">Add your bank account to receive bounty payouts automatically.</p>
                        </div>
                    )}
                </div>

                {/* Payment History */}
                <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700">
                        <h2 className="font-semibold text-gray-900 dark:text-white">Payment History</h2>
                    </div>
                    {list.length === 0 ? (
                        <div className="text-center py-12">
                            <DollarSign size={40} className="mx-auto text-gray-300 mb-3" />
                            <p className="text-gray-500 dark:text-gray-400">No payments yet. Submit reports to earn bounties!</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-gray-50 dark:bg-gray-800">
                                    <tr>
                                        <th className="text-left px-5 py-3 font-medium text-gray-600 dark:text-gray-300">Report</th>
                                        <th className="text-left px-5 py-3 font-medium text-gray-600 dark:text-gray-300">Program</th>
                                        <th className="text-left px-5 py-3 font-medium text-gray-600 dark:text-gray-300">Severity</th>
                                        <th className="text-left px-5 py-3 font-medium text-gray-600 dark:text-gray-300">Amount</th>
                                        <th className="text-left px-5 py-3 font-medium text-gray-600 dark:text-gray-300">Status</th>
                                        <th className="text-left px-5 py-3 font-medium text-gray-600 dark:text-gray-300">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {list.map(bounty => (
                                        <tr key={bounty.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                                            <td className="px-5 py-3 font-medium text-gray-900 dark:text-white">{bounty.report?.title}</td>
                                            <td className="px-5 py-3 text-gray-500 dark:text-gray-400">{bounty.program?.title}</td>
                                            <td className="px-5 py-3"><SeverityBadge severity={bounty.report?.severity} /></td>
                                            <td className="px-5 py-3 font-bold text-green-600 dark:text-green-400">₦{Number(bounty.amount).toLocaleString()}</td>
                                            <td className="px-5 py-3"><StatusBadge status={bounty.status} /></td>
                                            <td className="px-5 py-3 text-gray-400 text-xs">{new Date(bounty.created_at).toLocaleDateString()}</td>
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
