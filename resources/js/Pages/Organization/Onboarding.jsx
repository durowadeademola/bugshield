import { Head, useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
    Building2, Globe, Mail, Phone, MapPin, FileText,
    Upload, ChevronRight, ChevronLeft, Check, Shield
} from 'lucide-react';

const STEPS = [
    { id: 1, title: 'Company Info', icon: <Building2 size={20} />, desc: 'Basic organization details' },
    { id: 2, title: 'Contact & Location', icon: <MapPin size={20} />, desc: 'Where you operate' },
    { id: 3, title: 'Review & Submit', icon: <Check size={20} />, desc: 'Confirm your details' },
];

const COUNTRIES = [
    'Nigeria', 'Ghana', 'Kenya', 'South Africa', 'Egypt', 'Ethiopia',
    'Tanzania', 'Uganda', 'Rwanda', 'Senegal', 'Cameroon', 'Ivory Coast',
    'Angola', 'Mozambique', 'Zimbabwe', 'Zambia', 'Other',
];

function StepIndicator({ currentStep }) {
    return (
        <div className="mb-10 flex items-center justify-center gap-0">
            {STEPS.map((s, i) => (
                <div key={s.id} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                        currentStep > s.id
                            ? 'border-navy bg-navy text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
                            : currentStep === s.id
                                ? 'border-navy bg-surface text-ink dark:border-slate-100'
                                : 'border-line-input bg-surface text-ink-muted'
                    }`}>
                        {currentStep > s.id ? <Check size={16} /> : s.icon}
                    </div>
                    {i < STEPS.length - 1 && (
                        <div className={`h-0.5 w-16 mx-1 transition-all duration-300 ${
                            currentStep > s.id ? 'bg-navy dark:bg-slate-100' : 'bg-line'
                        }`} />
                    )}
                </div>
            ))}
        </div>
    );
}

function FieldLabel({ children, required }) {
    return (
        <label className="bs-label">
            {children} {required && <span className="text-red-600 dark:text-red-400">*</span>}
        </label>
    );
}

function Input({ className = '', ...props }) {
    return (
        <input
            className={`bs-input ${className}`}
            {...props}
        />
    );
}

function Textarea({ className = '', ...props }) {
    return (
        <textarea
            className={`bs-input resize-none ${className}`}
            {...props}
        />
    );
}

export default function Onboarding({ existingOrg }) {
    const [step, setStep] = useState(1);
    const [logoPreview, setLogoPreview] = useState(
        existingOrg?.logo_path ? `/storage/${existingOrg.logo_path}` : null
    );

    const { data, setData, post, processing, errors } = useForm({
        name:         existingOrg?.name ?? '',
        email:        existingOrg?.email ?? '',
        website:      existingOrg?.website ?? '',
        phone_number: existingOrg?.phone_number ?? '',
        country:      existingOrg?.country ?? 'Nigeria',
        state:        existingOrg?.state ?? '',
        address:      existingOrg?.address ?? '',
        description:  existingOrg?.description ?? '',
        logo:         null,
    });

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('logo', file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post('/org/onboarding');
    };

    const canProceed = () => {
        if (step === 1) return data.name.trim() && data.email.trim();
        if (step === 2) return data.country.trim();
        return true;
    };

    return (
        <>
            <Head title="Set Up Your Organization — Bluestrike" />
            <div className="flex min-h-screen flex-col bg-canvas text-ink">

                {/* Header */}
                <header className="border-b border-line bg-surface">
                    <div className="max-w-xl mx-auto px-6 h-14 flex items-center justify-between">
                        <div className="bs-brand">
                            <Shield size={20} className="text-ink" />
                            <span>Bluestrike</span>
                        </div>
                        <span className="text-sm text-ink-muted">Organization Setup</span>
                    </div>
                </header>

                <div className="flex-1 flex items-start justify-center py-10 px-4">
                    <div className="w-full max-w-xl">
                        <div className="mb-8 text-center">
                            <h1 className="bs-page-title">Welcome to Bluestrike</h1>
                            <p className="bs-page-subtitle">
                                Let's set up your organization profile before you create your first bug bounty program.
                            </p>
                        </div>

                        <StepIndicator currentStep={step} />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.25 }}
                            >
                                <div className="bs-card p-8">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-muted text-ink-muted">
                                            {STEPS[step - 1].icon}
                                        </div>
                                        <div>
                                            <h2 className="bs-card-title">
                                                {STEPS[step - 1].title}
                                            </h2>
                                            <p className="text-sm text-ink-muted">{STEPS[step - 1].desc}</p>
                                        </div>
                                    </div>

                                    <form onSubmit={submit}>
                                        {/* ── STEP 1: Company Info ── */}
                                        {step === 1 && (
                                            <div className="space-y-5">
                                                {/* Logo */}
                                                <div>
                                                    <FieldLabel>Company Logo</FieldLabel>
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-line-input bg-surface-muted">
                                                            {logoPreview ? (
                                                                <img src={logoPreview} alt="Logo preview" className="w-full h-full object-contain" />
                                                            ) : (
                                                                <Upload size={24} className="text-ink-muted" />
                                                            )}
                                                        </div>
                                                        <label className="bs-btn-secondary cursor-pointer">
                                                            <span>Upload Logo</span>
                                                            <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
                                                        </label>
                                                    </div>
                                                </div>

                                                <div>
                                                    <FieldLabel required>Organization Name</FieldLabel>
                                                    <Input
                                                        type="text"
                                                        value={data.name}
                                                        onChange={e => setData('name', e.target.value)}
                                                        placeholder="e.g. Access Bank Plc"
                                                    />
                                                    {errors.name && <p className="bs-input-error">{errors.name}</p>}
                                                </div>

                                                <div>
                                                    <FieldLabel required>Organization Email</FieldLabel>
                                                    <Input
                                                        type="email"
                                                        value={data.email}
                                                        onChange={e => setData('email', e.target.value)}
                                                        placeholder="security@yourcompany.com"
                                                    />
                                                    {errors.email && <p className="bs-input-error">{errors.email}</p>}
                                                </div>

                                                <div>
                                                    <FieldLabel>Website</FieldLabel>
                                                    <Input
                                                        type="url"
                                                        value={data.website}
                                                        onChange={e => setData('website', e.target.value)}
                                                        placeholder="https://yourcompany.com"
                                                    />
                                                    {errors.website && <p className="bs-input-error">{errors.website}</p>}
                                                </div>

                                                <div>
                                                    <FieldLabel>Description</FieldLabel>
                                                    <Textarea
                                                        value={data.description}
                                                        onChange={e => setData('description', e.target.value)}
                                                        placeholder="Brief description of your organization and what you do..."
                                                        rows={3}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {/* ── STEP 2: Contact & Location ── */}
                                        {step === 2 && (
                                            <div className="space-y-5">
                                                <div>
                                                    <FieldLabel>Phone Number</FieldLabel>
                                                    <Input
                                                        type="tel"
                                                        value={data.phone_number}
                                                        onChange={e => setData('phone_number', e.target.value)}
                                                        placeholder="+234 800 000 0000"
                                                    />
                                                </div>

                                                <div>
                                                    <FieldLabel required>Country</FieldLabel>
                                                    <select
                                                        value={data.country}
                                                        onChange={e => setData('country', e.target.value)}
                                                        className="bs-input"
                                                    >
                                                        {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                                                    </select>
                                                </div>

                                                <div>
                                                    <FieldLabel>State / Province</FieldLabel>
                                                    <Input
                                                        type="text"
                                                        value={data.state}
                                                        onChange={e => setData('state', e.target.value)}
                                                        placeholder="Lagos State"
                                                    />
                                                </div>

                                                <div>
                                                    <FieldLabel>Office Address</FieldLabel>
                                                    <Textarea
                                                        value={data.address}
                                                        onChange={e => setData('address', e.target.value)}
                                                        placeholder="123 Victoria Island, Lagos..."
                                                        rows={2}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {/* ── STEP 3: Review ── */}
                                        {step === 3 && (
                                            <div className="space-y-4">
                                                <p className="mb-4 text-sm text-ink-muted">
                                                    Review your organization details below before submitting.
                                                </p>
                                                <div className="mb-4 flex items-center gap-4 rounded-xl bg-surface-muted p-4">
                                                    {logoPreview ? (
                                                        <img src={logoPreview} alt="Logo" className="h-16 w-16 rounded-xl bg-surface object-contain shadow-card" />
                                                    ) : (
                                                        <div className="bs-avatar h-16 w-16 rounded-xl bg-surface text-2xl shadow-card">
                                                            {data.name[0] || 'O'}
                                                        </div>
                                                    )}
                                                    <div>
                                                        <p className="font-semibold text-ink">{data.name || 'Organization Name'}</p>
                                                        <p className="text-sm text-ink-muted">{data.email}</p>
                                                        {data.website && <p className="text-sm font-medium text-ink">{data.website}</p>}
                                                    </div>
                                                </div>
                                                {[
                                                    ['Country', data.country],
                                                    ['State', data.state],
                                                    ['Phone', data.phone_number],
                                                    ['Address', data.address],
                                                ].filter(([, v]) => v).map(([label, value]) => (
                                                    <div key={label} className="flex gap-2 text-sm">
                                                        <span className="w-20 flex-shrink-0 text-ink-muted">{label}:</span>
                                                        <span className="text-ink">{value}</span>
                                                    </div>
                                                ))}
                                                {data.description && (
                                                    <div className="text-sm mt-2">
                                                        <span className="mb-1 block text-ink-muted">Description:</span>
                                                        <span className="text-sm leading-relaxed text-ink-soft">{data.description}</span>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Navigation */}
                                        <div className="flex items-center justify-between mt-8 pt-6 border-t border-line">
                                            <button
                                                type="button"
                                                onClick={() => setStep(s => s - 1)}
                                                disabled={step === 1}
                                                className="bs-btn-ghost disabled:opacity-30"
                                            >
                                                <ChevronLeft size={16} /> Previous
                                            </button>

                                            {step < 3 ? (
                                                <button
                                                    type="button"
                                                    onClick={() => setStep(s => s + 1)}
                                                    disabled={!canProceed()}
                                                    className="bs-btn-primary px-6"
                                                >
                                                    Continue <ChevronRight size={16} />
                                                </button>
                                            ) : (
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="bs-btn-primary px-6"
                                                >
                                                    {processing ? 'Saving...' : 'Complete Setup'}
                                                    <Check size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <p className="mt-4 text-center text-sm text-ink-muted">
                            You can update these details later from your organization settings.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
