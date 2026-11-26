import { useState, useEffect } from 'react';
import { Calculator, ChevronDown, ChevronUp } from 'lucide-react';

const METRICS = {
    AV: {
        label: 'Attack Vector',
        options: [
            { value: 'N', label: 'Network', score: 0.85 },
            { value: 'A', label: 'Adjacent', score: 0.62 },
            { value: 'L', label: 'Local', score: 0.55 },
            { value: 'P', label: 'Physical', score: 0.2 },
        ],
    },
    AC: {
        label: 'Attack Complexity',
        options: [
            { value: 'L', label: 'Low', score: 0.77 },
            { value: 'H', label: 'High', score: 0.44 },
        ],
    },
    PR: {
        label: 'Privileges Required',
        options: [
            { value: 'N', label: 'None', score: { U: 0.85, C: 0.85 } },
            { value: 'L', label: 'Low', score: { U: 0.62, C: 0.68 } },
            { value: 'H', label: 'High', score: { U: 0.27, C: 0.5 } },
        ],
    },
    UI: {
        label: 'User Interaction',
        options: [
            { value: 'N', label: 'None', score: 0.85 },
            { value: 'R', label: 'Required', score: 0.62 },
        ],
    },
    S: {
        label: 'Scope',
        options: [
            { value: 'U', label: 'Unchanged' },
            { value: 'C', label: 'Changed' },
        ],
    },
    C: {
        label: 'Confidentiality',
        options: [
            { value: 'N', label: 'None', score: 0 },
            { value: 'L', label: 'Low', score: 0.22 },
            { value: 'H', label: 'High', score: 0.56 },
        ],
    },
    I: {
        label: 'Integrity',
        options: [
            { value: 'N', label: 'None', score: 0 },
            { value: 'L', label: 'Low', score: 0.22 },
            { value: 'H', label: 'High', score: 0.56 },
        ],
    },
    A: {
        label: 'Availability',
        options: [
            { value: 'N', label: 'None', score: 0 },
            { value: 'L', label: 'Low', score: 0.22 },
            { value: 'H', label: 'High', score: 0.56 },
        ],
    },
};

function roundup(input) {
    const intInput = Math.round(input * 100000);
    if (intInput % 10000 === 0) return intInput / 100000;
    return (Math.floor(intInput / 10000) + 1) / 10;
}

function calcScore(vals) {
    const scope = vals.S;
    const avScore = METRICS.AV.options.find(o => o.value === vals.AV)?.score ?? 0;
    const acScore = METRICS.AC.options.find(o => o.value === vals.AC)?.score ?? 0;
    const prOpt = METRICS.PR.options.find(o => o.value === vals.PR);
    const prScore = prOpt ? (typeof prOpt.score === 'object' ? prOpt.score[scope] : prOpt.score) : 0;
    const uiScore = METRICS.UI.options.find(o => o.value === vals.UI)?.score ?? 0;
    const cScore = METRICS.C.options.find(o => o.value === vals.C)?.score ?? 0;
    const iScore = METRICS.I.options.find(o => o.value === vals.I)?.score ?? 0;
    const aScore = METRICS.A.options.find(o => o.value === vals.A)?.score ?? 0;

    const iscBase = 1 - (1 - cScore) * (1 - iScore) * (1 - aScore);
    let isc;
    if (scope === 'U') {
        isc = 6.42 * iscBase;
    } else {
        isc = 7.52 * (iscBase - 0.029) - 3.25 * Math.pow(iscBase - 0.02, 15);
    }

    const esc = 8.22 * avScore * acScore * prScore * uiScore;

    if (isc <= 0) return 0;
    if (scope === 'U') return roundup(Math.min(isc + esc, 10));
    return roundup(Math.min(1.08 * (isc + esc), 10));
}

function getSeverity(score) {
    if (score === 0) return { label: 'None', color: 'text-ink-muted', bg: 'bg-surface-muted', bar: 'bg-slate-400' };
    if (score < 4.0) return { label: 'Low', color: 'text-blue-700 dark:text-blue-300', bg: 'bg-blue-50 dark:bg-blue-400/10', bar: 'bg-blue-500' };
    if (score < 7.0) return { label: 'Medium', color: 'text-amber-700 dark:text-amber-300', bg: 'bg-amber-50 dark:bg-amber-400/10', bar: 'bg-amber-500' };
    if (score < 9.0) return { label: 'High', color: 'text-orange-700 dark:text-orange-300', bg: 'bg-orange-50 dark:bg-orange-400/10', bar: 'bg-orange-500' };
    return { label: 'Critical', color: 'text-red-700 dark:text-red-300', bg: 'bg-red-50 dark:bg-red-400/10', bar: 'bg-red-500' };
}

function buildVector(vals) {
    return `CVSS:3.1/AV:${vals.AV}/AC:${vals.AC}/PR:${vals.PR}/UI:${vals.UI}/S:${vals.S}/C:${vals.C}/I:${vals.I}/A:${vals.A}`;
}

const INITIAL = { AV: 'N', AC: 'L', PR: 'N', UI: 'N', S: 'U', C: 'N', I: 'N', A: 'N' };

export default function CvssCalculator({ onScoreChange }) {
    const [vals, setVals] = useState(INITIAL);
    const [collapsed, setCollapsed] = useState(false);

    const score = calcScore(vals);
    const severity = getSeverity(score);
    const vector = buildVector(vals);

    useEffect(() => {
        onScoreChange?.(score, vector, severity.label.toLowerCase());
    }, [score, vector]);

    const set = (key, val) => setVals(prev => ({ ...prev, [key]: val }));

    const optionCls = (active) =>
        `rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            active
                ? 'bg-navy text-white dark:bg-slate-100 dark:text-slate-900'
                : 'bg-surface text-ink-soft shadow-[0_0_0_1px_rgb(var(--bs-input-line))] hover:bg-surface-muted hover:text-ink'
        }`;

    return (
        <div className="bs-card overflow-hidden">
            <button
                type="button"
                onClick={() => setCollapsed(c => !c)}
                className={`flex w-full items-center justify-between px-6 py-4 transition-colors hover:bg-surface-muted/60 ${collapsed ? '' : 'border-b border-line'}`}
            >
                <div className="flex flex-wrap items-center gap-3">
                    <Calculator size={18} className="text-ink-muted" />
                    <span className="bs-card-title">CVSS 3.1 Score Calculator</span>
                    <span className={`bs-badge tabular-nums ${severity.bg} ${severity.color}`}>
                        {score.toFixed(1)} – {severity.label}
                    </span>
                </div>
                {collapsed ? <ChevronDown size={16} className="text-ink-muted" /> : <ChevronUp size={16} className="text-ink-muted" />}
            </button>

            {!collapsed && (
                <div className="space-y-6 px-6 py-5">
                    {/* Score Display */}
                    <div className="flex items-center gap-5 rounded-lg bg-surface-muted p-4">
                        <div className="text-center">
                            <p className="text-[2.25rem] font-semibold leading-none tracking-display tabular-nums text-ink">{score.toFixed(1)}</p>
                            <p className={`mt-1 text-sm font-medium ${severity.color}`}>{severity.label}</p>
                        </div>
                        <div className="flex-1">
                            <div className="h-2 overflow-hidden rounded-full bg-line">
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${severity.bar}`}
                                    style={{ width: `${(score / 10) * 100}%` }}
                                />
                            </div>
                            <p className="mt-2 break-all font-mono text-xs text-ink-muted">{vector}</p>
                        </div>
                    </div>

                    {/* Exploitability */}
                    <div>
                        <p className="mb-3 text-sm font-semibold text-ink">Exploitability Metrics</p>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {['AV', 'AC', 'PR', 'UI'].map(key => (
                                <div key={key}>
                                    <label className="bs-label text-xs">
                                        {METRICS[key].label}
                                    </label>
                                    <div className="flex flex-wrap gap-1.5">
                                        {METRICS[key].options.map(opt => (
                                            <button
                                                key={opt.value}
                                                type="button"
                                                onClick={() => set(key, opt.value)}
                                                className={optionCls(vals[key] === opt.value)}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Scope */}
                    <div>
                        <label className="bs-label text-xs">Scope</label>
                        <div className="flex gap-1.5">
                            {METRICS.S.options.map(opt => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => set('S', opt.value)}
                                    className={optionCls(vals.S === opt.value)}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Impact */}
                    <div>
                        <p className="mb-3 text-sm font-semibold text-ink">Impact Metrics</p>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            {['C', 'I', 'A'].map(key => (
                                <div key={key}>
                                    <label className="bs-label text-xs">
                                        {METRICS[key].label}
                                    </label>
                                    <div className="flex flex-wrap gap-1.5">
                                        {METRICS[key].options.map(opt => (
                                            <button
                                                key={opt.value}
                                                type="button"
                                                onClick={() => set(key, opt.value)}
                                                className={optionCls(vals[key] === opt.value)}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="border-t border-line pt-4 text-xs text-ink-muted">
                        Score will be auto-filled in the form above. Vector: <span className="font-mono">{vector}</span>
                    </p>
                </div>
            )}
        </div>
    );
}
