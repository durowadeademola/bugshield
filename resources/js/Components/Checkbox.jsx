export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={`h-4 w-4 rounded border-line-input bg-surface text-navy focus:ring-navy focus:ring-offset-surface dark:text-slate-200 dark:focus:ring-slate-300 ${className}`}
        />
    );
}
