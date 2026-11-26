export default function AnalyticsCard({ title, children }) {
    return (
        <div className="bs-card overflow-hidden">
            <div className="bs-card-header">
                <h3 className="bs-card-title">
                    {title}
                </h3>
            </div>
            <div className="px-6 py-5">{children}</div>
        </div>
    );
}
