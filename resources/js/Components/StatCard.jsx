import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

// One cell of a joined KPI strip — wrap several in
// <div className="bs-kpis grid-cols-2 lg:grid-cols-4">…</div>.
// The trend note stays grey; a negative trend colours the number instead.
export default function StatCard({ title, value, trend, positive, negative }) {
    return (
        <div className="bs-kpi">
            <p className="bs-kpi-label">{title}</p>
            <p className={`bs-kpi-value ${negative ? '!text-red-700 dark:!text-red-400' : ''}`}>{value}</p>
            {trend && (
                <p className="bs-kpi-desc flex items-center gap-1">
                    {positive && <ArrowUpRight size={14} />}
                    {negative && <ArrowDownRight size={14} />}
                    {trend}
                </p>
            )}
        </div>
    );
}
