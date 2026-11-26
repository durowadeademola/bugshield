export default function SideStat({ label, value }) {
    return (
        <div className="bs-card flex items-center justify-between px-4 py-3">
            <span className="text-sm text-ink-muted">
                {label}
            </span>
            <span className="text-lg font-semibold tabular-nums text-ink">
                {value}
            </span>
        </div>
    );
}
