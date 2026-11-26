const SEVERITY = {
    critical: 'bg-red-50 text-red-700 dark:bg-red-400/10 dark:text-red-300',
    high: 'bg-orange-50 text-orange-700 dark:bg-orange-400/10 dark:text-orange-300',
    medium: 'bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300',
    low: 'bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300',
    informational: 'bg-surface-muted text-ink-soft',
};

export default function SeverityBadge({ severity }) {
    return (
        <span className={`bs-badge capitalize ${SEVERITY[severity] || SEVERITY.informational}`}>
            {severity || 'N/A'}
        </span>
    );
}
