import { Head, useForm, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import CvssCalculator from '@/Components/CvssCalculator';
import { ArrowLeft, Shield } from 'lucide-react';

const Field = ({ label, error, children, hint, required }) => (
    <div>
        <label className="bs-label">
            {label} {required && <span className="text-red-600 dark:text-red-400">*</span>}
        </label>
        {children}
        {hint && <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>}
        {error && <p className="bs-input-error">{error}</p>}
    </div>
);

const inputCls = 'bs-input';

const WEAKNESSES = [
    'SQL Injection', 'Cross-Site Scripting (XSS)', 'Cross-Site Request Forgery (CSRF)',
    'Server-Side Request Forgery (SSRF)', 'Remote Code Execution (RCE)',
    'Insecure Direct Object Reference (IDOR)', 'Authentication Bypass',
    'Authorization Bypass', 'Information Disclosure', 'Path Traversal',
    'Command Injection', 'XML External Entity (XXE)', 'Broken Access Control',
    'Security Misconfiguration', 'Sensitive Data Exposure', 'Open Redirect',
    'Business Logic Vulnerability', 'Race Condition', 'Memory Corruption', 'Other',
];

const SEVERITY_FROM_SCORE = (score) => {
    if (score === 0) return 'informational';
    if (score < 4.0) return 'low';
    if (score < 7.0) return 'medium';
    if (score < 9.0) return 'high';
    return 'critical';
};

export default function CreateReport({ program }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        steps_to_reproduce: '',
        proof_of_concept: '',
        url: '',
        asset: '',
        weakness: '',
        severity: 'medium',
        impact: '',
        cvss_score: '',
        cvss_vector: '',
    });

    const handleCvssChange = (score, vector, severityLabel) => {
        if (score > 0) {
            setData(prev => ({
                ...prev,
                cvss_score: score.toString(),
                cvss_vector: vector,
                severity: SEVERITY_FROM_SCORE(score),
            }));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(`/researcher/programs/${program.id}/submit`);
    };

    return (
        <>
            <Head title={`Submit Report - ${program.title}`} />
            <DashboardLayout
                title="Submit Vulnerability Report"
                subtitle={
                    <span className="inline-flex items-center gap-2">
                        {program.logo_path ? (
                            <img src={`/storage/${program.logo_path}`} className="h-5 w-5 rounded object-cover" alt="" />
                        ) : (
                            <Shield size={15} />
                        )}
                        {program.title}
                    </span>
                }
                actions={
                    <Link href={`/researcher/programs/${program.id}`} className="bs-btn-secondary">
                        <ArrowLeft size={16} /> Back to Program
                    </Link>
                }
            >
                <div className="max-w-3xl">
                    <form onSubmit={submit} className="space-y-6">
                        {/* Vulnerability Summary */}
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header"><h2 className="bs-card-title">Vulnerability Summary</h2></div>
                            <div className="space-y-5 px-6 py-5">

                            <Field label="Title" error={errors.title} required hint="Brief descriptive title of the vulnerability">
                                <input className={inputCls} value={data.title} onChange={e => setData('title', e.target.value)} placeholder="e.g. SQL Injection in /api/users endpoint" />
                            </Field>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Field label="Severity" error={errors.severity} required hint="Auto-filled by CVSS calculator below">
                                    <select className={inputCls} value={data.severity} onChange={e => setData('severity', e.target.value)}>
                                        <option value="critical">Critical</option>
                                        <option value="high">High</option>
                                        <option value="medium">Medium</option>
                                        <option value="low">Low</option>
                                        <option value="informational">Informational</option>
                                    </select>
                                </Field>

                                <Field label="Vulnerability Type / Weakness" error={errors.weakness} required>
                                    <select className={inputCls} value={data.weakness} onChange={e => setData('weakness', e.target.value)}>
                                        <option value="">Select weakness...</option>
                                        {WEAKNESSES.map(w => <option key={w} value={w}>{w}</option>)}
                                    </select>
                                </Field>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Field label="Affected Asset" error={errors.asset} required hint="Domain, endpoint, or app component">
                                    <input className={inputCls} value={data.asset} onChange={e => setData('asset', e.target.value)} placeholder="e.g. api.example.com" />
                                </Field>
                                <Field label="Affected URL" error={errors.url} hint="Direct URL to the vulnerable resource">
                                    <input className={inputCls} type="url" value={data.url} onChange={e => setData('url', e.target.value)} placeholder="https://..." />
                                </Field>
                            </div>
                            </div>
                        </div>

                        {/* CVSS 3.1 Calculator */}
                        <div>
                            <CvssCalculator onScoreChange={handleCvssChange} />
                            {/* Hidden read-only display of auto-filled values */}
                            {data.cvss_score && (
                                <div className="mt-3 grid grid-cols-2 gap-3">
                                    <div>
                                        <p className="mb-1 text-xs text-ink-muted">Auto-filled CVSS Score</p>
                                        <input className={`${inputCls} bg-surface-muted`} readOnly value={data.cvss_score} />
                                    </div>
                                    <div>
                                        <p className="mb-1 text-xs text-ink-muted">Auto-filled CVSS Vector</p>
                                        <input className={`${inputCls} bg-surface-muted font-mono text-xs`} readOnly value={data.cvss_vector} />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Detailed Report */}
                        <div className="bs-card overflow-hidden">
                            <div className="bs-card-header"><h2 className="bs-card-title">Detailed Report</h2></div>
                            <div className="space-y-5 px-6 py-5">

                            <Field label="Description" error={errors.description} required hint="Describe the vulnerability in detail. What is it and how did you find it?">
                                <textarea className={inputCls} rows={5} value={data.description} onChange={e => setData('description', e.target.value)} placeholder="Provide a clear, detailed description of the vulnerability..." />
                            </Field>

                            <Field label="Steps to Reproduce" error={errors.steps_to_reproduce} required hint="Step-by-step instructions to reproduce the issue">
                                <textarea className={inputCls} rows={6} value={data.steps_to_reproduce} onChange={e => setData('steps_to_reproduce', e.target.value)} placeholder="1. Navigate to...&#10;2. Click on...&#10;3. Enter the following payload...&#10;4. Observe that..." />
                            </Field>

                            <Field label="Proof of Concept" error={errors.proof_of_concept} hint="Code, payloads, or commands used to demonstrate the vulnerability">
                                <textarea className={`${inputCls} font-mono`} rows={5} value={data.proof_of_concept} onChange={e => setData('proof_of_concept', e.target.value)} placeholder="Paste payload, code snippet, or PoC here..." />
                            </Field>

                            <Field label="Impact" error={errors.impact} required hint="Describe the potential impact if this vulnerability is exploited">
                                <textarea className={inputCls} rows={4} value={data.impact} onChange={e => setData('impact', e.target.value)} placeholder="Describe the business and technical impact of this vulnerability..." />
                            </Field>
                            </div>
                        </div>

                        {/* Responsible Disclosure Notice */}
                        <div className="rounded-card bg-surface-muted p-4">
                            <p className="text-sm text-ink-soft">
                                <strong className="font-semibold text-ink">Responsible Disclosure:</strong> By submitting this report, you agree to follow responsible disclosure principles. Do not exploit the vulnerability beyond what is necessary for demonstration purposes, and do not share details publicly until the issue is resolved.
                            </p>
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            <Link href={`/researcher/programs/${program.id}`} className="bs-btn-secondary">
                                Cancel
                            </Link>
                            <button type="submit" disabled={processing} className="bs-btn-primary px-6">
                                {processing ? 'Submitting...' : 'Submit Report'}
                            </button>
                        </div>
                    </form>
                </div>
            </DashboardLayout>
        </>
    );
}
