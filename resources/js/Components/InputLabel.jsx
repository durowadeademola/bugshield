export default function InputLabel({ value, className = '', children, ...props }) {
    return (
        <label {...props} className={`bs-label ${className}`}>
            {value ? value : children}
        </label>
    );
}
