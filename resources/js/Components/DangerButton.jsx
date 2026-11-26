export default function DangerButton({ className = '', disabled, children, ...props }) {
    return (
        <button {...props} disabled={disabled} className={`bs-btn-danger ${className}`}>
            {children}
        </button>
    );
}
