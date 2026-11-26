export default function DashboardCard({ title, value, icon }) {
    return (
        <div className="bs-card p-6">
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="bs-kpi-label">{title}</p>
                    <p className="bs-kpi-value">{value}</p>
                </div>
                {icon && <div className="text-ink-muted">{icon}</div>}
            </div>
        </div>
    );
}
