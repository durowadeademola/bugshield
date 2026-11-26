export default function FeatureGridItem({ label, icon, isNew }) {
    return (
        <div className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center space-x-3">
                <div className="text-2xl text-blue-600 dark:text-blue-400">{icon}</div>
                <div className="font-display text-lg font-semibold text-gray-900 dark:text-white">{label}</div>
            </div>
            {isNew && (
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                    New
                </span>
            )}
        </div>
    );
}
