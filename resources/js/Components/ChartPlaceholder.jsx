export default function ChartPlaceholder({ height }) {
    return (
        <div
            className={`w-full ${height} flex items-center justify-center rounded-lg bg-surface-muted`}
        >
            <span className="text-sm text-ink-muted">Chart goes here</span>
        </div>
    );
}
