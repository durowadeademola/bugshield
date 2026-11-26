// Soft pills with no outline (Blueflow's badge style).
const TONES = {
    amber: 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300',
    blue: 'bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300',
    green: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300',
    red: 'bg-red-50 text-red-700 dark:bg-red-400/10 dark:text-red-300',
    gray: 'bg-surface-muted text-ink-soft',
    indigo: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300',
    violet: 'bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300',
};

const STATUS_TONE = {
    pending: 'amber',
    triaged: 'blue',
    resolved: 'green',
    cancelled: 'red',
    active: 'green',
    inactive: 'gray',
    paid: 'green',
    bug_bounty: 'indigo',
    vdp: 'violet',
    pentest: 'red',
};

const LABELS = {
    bug_bounty: 'Bug Bounty',
    vdp: 'VDP',
    pentest: 'Pentest',
};

export { TONES };

export default function StatusBadge({ status }) {
    return (
        <span className={`bs-badge capitalize ${TONES[STATUS_TONE[status] ?? 'gray']}`}>
            {LABELS[status] || status}
        </span>
    );
}
