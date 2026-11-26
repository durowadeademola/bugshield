import { Head, useForm, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { ArrowLeft } from 'lucide-react';

const Field = ({ label, error, children, hint }) => (
    <div>
        <label className="bs-label">{label}</label>
        {children}
        {hint && <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>}
        {error && <p className="bs-input-error">{error}</p>}
    </div>
);

const inputCls = 'bs-input';

export default function EditProgram({ program }) {
    const { data, setData, put, processing, errors } = useForm({
        title: program.title || '',
        description: program.description || '',
        type: program.type || 'bug_bounty',
        asset: program.asset || '',
        in_scope: program.in_scope || '',
        out_of_scope: program.out_of_scope || '',
        policy: program.policy || '',
        response_sla: program.response_sla || '',
        critical_bounty_range: program.critical_bounty_range || '',
        high_bounty_range: program.high_bounty_range || '',
        medium_bounty_range: program.medium_bounty_range || '',
        low_bounty_range: program.low_bounty_range || '',
        informational_bounty_range: program.informational_bounty_range || '',
        is_public: program.is_public,
        is_active: program.is_active,
        logo: null,
    });

    const submit = (e) => {
        e.preventDefault();
        put(`/org/programs/${program.id}`, { forceFormData: true });
    };

    return (
        <>
            <Head title={`Edit - ${program.title}`} />
            <DashboardLayout
                title="Edit Program"
                actions={
                    <Link href={`/org/programs/${program.id}`} className="bs-btn-secondary">
                        <ArrowLeft size={16} /> Back to Program
                    </Link>
                }
            >
                <div className="max-w-3xl">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="bs-card space-y-5 p-6">
                            <h2 className="bs-card-title">Basic Information</h2>

                            <Field label="Program Title" error={errors.title}>
                                <input className={inputCls} value={data.title} onChange={e => setData('title', e.target.value)} />
                            </Field>

                            <Field label="Description" error={errors.description}>
                                <textarea className={inputCls} rows={4} value={data.description} onChange={e => setData('description', e.target.value)} />
                            </Field>

                            <Field label="Program Type" error={errors.type}>
                                <select className={inputCls} value={data.type} onChange={e => setData('type', e.target.value)}>
                                    <option value="bug_bounty">Bug Bounty</option>
                                    <option value="vdp">Vulnerability Disclosure Program (VDP)</option>
                                    <option value="pentest">Penetration Testing</option>
                                </select>
                            </Field>

                            <div className="flex gap-6">
                                <Field label="Visibility" error={errors.is_public}>
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" checked={data.is_public} onChange={() => setData('is_public', true)} className="h-4 w-4 border-line-input text-navy focus:ring-navy dark:bg-surface-muted" />
                                            <span className="text-sm text-ink">Public</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" checked={!data.is_public} onChange={() => setData('is_public', false)} className="h-4 w-4 border-line-input text-navy focus:ring-navy dark:bg-surface-muted" />
                                            <span className="text-sm text-ink">Private</span>
                                        </label>
                                    </div>
                                </Field>
                                <Field label="Status" error={errors.is_active}>
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" checked={data.is_active} onChange={() => setData('is_active', true)} className="h-4 w-4 border-line-input text-navy focus:ring-navy dark:bg-surface-muted" />
                                            <span className="text-sm text-ink">Active</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" checked={!data.is_active} onChange={() => setData('is_active', false)} className="h-4 w-4 border-line-input text-navy focus:ring-navy dark:bg-surface-muted" />
                                            <span className="text-sm text-ink">Paused</span>
                                        </label>
                                    </div>
                                </Field>
                            </div>

                            <Field label="New Logo (optional)" hint="PNG, JPG up to 2MB">
                                <input type="file" accept="image/*" onChange={e => setData('logo', e.target.files[0])} className="block w-full text-sm text-ink-muted file:mr-3 file:rounded-lg file:border-0 file:bg-surface-muted file:px-3 file:py-2 file:text-sm file:font-medium file:text-ink hover:file:bg-line" />
                            </Field>
                        </div>

                        <div className="bs-card space-y-5 p-6">
                            <h2 className="bs-card-title">Scope & Assets</h2>

                            <Field label="Assets" error={errors.asset}>
                                <textarea className={inputCls} rows={2} value={data.asset} onChange={e => setData('asset', e.target.value)} />
                            </Field>
                            <Field label="In Scope" error={errors.in_scope}>
                                <textarea className={inputCls} rows={4} value={data.in_scope} onChange={e => setData('in_scope', e.target.value)} />
                            </Field>
                            <Field label="Out of Scope" error={errors.out_of_scope}>
                                <textarea className={inputCls} rows={4} value={data.out_of_scope} onChange={e => setData('out_of_scope', e.target.value)} />
                            </Field>
                            <Field label="Policy" error={errors.policy}>
                                <textarea className={inputCls} rows={3} value={data.policy} onChange={e => setData('policy', e.target.value)} />
                            </Field>
                            <Field label="Response SLA" error={errors.response_sla}>
                                <input className={inputCls} value={data.response_sla} onChange={e => setData('response_sla', e.target.value)} />
                            </Field>
                        </div>

                        {data.type === 'bug_bounty' && (
                            <div className="bs-card space-y-5 p-6">
                                <h2 className="bs-card-title">Bounty Ranges (NGN)</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {['critical', 'high', 'medium', 'low', 'informational'].map(level => (
                                        <Field key={level} label={level.charAt(0).toUpperCase() + level.slice(1)} error={errors[`${level}_bounty_range`]}>
                                            <input className={inputCls} value={data[`${level}_bounty_range`]} onChange={e => setData(`${level}_bounty_range`, e.target.value)} />
                                        </Field>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="flex items-center justify-end gap-3">
                            <Link href={`/org/programs/${program.id}`} className="bs-btn-secondary">
                                Cancel
                            </Link>
                            <button type="submit" disabled={processing} className="bs-btn-primary px-6">
                                {processing ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </DashboardLayout>
        </>
    );
}
