export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p {...props} className={`bs-input-error ${className}`}>
            {message}
        </p>
    ) : null;
}
