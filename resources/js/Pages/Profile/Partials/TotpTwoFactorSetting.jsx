import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import PasswordConfirmModal from '@/Components/PasswordConfirmModal';
import Dialogue from '@/Components/Dialogue';
import { Copy } from 'lucide-react';

export default function TotpTwoFactorSetting() {
    const user = usePage().props.auth.user;
    const [qrCode, setQrCode] = useState(null);
    const [recoveryCodes, setRecoveryCodes] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showEnablePasswordModal, setShowEnablePasswordModal] = useState(false);
    const [showDisablePasswordModal, setShowDisablePasswordModal] = useState(false);
    const [showInfoPasswordModal, setShowInfoPasswordModal] = useState(false);
    const [dialogue, setDialogue] = useState({
        isOpen: false,
        type: 'success',
        title: '',
        message: '',
    });

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
            .then(() => {
                setDialogue({
                    isOpen: true,
                    type: 'success',
                    title: 'Copied!',
                    message: 'Recovery code copied to clipboard.',
                });
            })
            .catch(() => {
                setDialogue({
                    isOpen: true,
                    type: 'error',
                    title: 'Failed!',
                    message: 'Could not copy to clipboard. Try again.',
                });
            });
    };

    // Fetch QR code and recovery codes
    const fetch2FAInfo = () => {
        axios.get(route('two-factor.qr-code')).then((res) => setQrCode(res.data.svg));
        axios.get(route('two-factor.recovery-codes')).then((res) => setRecoveryCodes(res.data));
    };

    // Enable 2FA after password confirmed
    const enable2FA = () => {
        setIsLoading(true);
        axios
            .post(route('totp-2fa-enable'))
            .then(() => {
                fetch2FAInfo();
                setDialogue({
                    isOpen: true,
                    type: 'success',
                    title: 'Enabled!',
                    message: 'TOTP Two Factor Authentication Enabled.',
                });
                location.reload(true);
            })
            .catch(() => {
                setDialogue({
                    isOpen: true,
                    type: 'error',
                    title: 'Error',
                    message: 'Failed to enable 2FA.',
                });
            })
            .finally(() => setIsLoading(false));
    };

    // Disable 2FA with password confirmation
    const disable2FAConfirmed = (password) => {
        setIsLoading(true);
        axios
            .delete(route('totp-2fa-disable'), { data: { password } })
            .then(() => {
                setQrCode(null);
                setRecoveryCodes([]);
                setDialogue({
                    isOpen: true,
                    type: 'success',
                    title: 'Disabled!',
                    message: 'TOTP Two Factor Authentication Disabled.',
                });
                setShowDisablePasswordModal(false);
                location.reload(true);
            })
            .catch((error) => {
                setDialogue({
                    isOpen: true,
                    type: 'error',
                    title: 'Error!',
                    message: error.response?.data?.message || 'Failed to disable 2FA.',
                });
            })
            .finally(() => setIsLoading(false));
    };

    const regenerateCodes = () => {
        setIsLoading(true);
        axios
        .post(route('two-factor.recovery-codes'))
        .then((res) => {
            setRecoveryCodes(res.data);
            location.reload(true);
        })
        .catch((error) => {
            setDialogue({
                isOpen: true,
                type: 'error',
                title: 'Error!',
                message: error.response?.data?.message || 'Failed to regenerate recovery codes.',
            });
        })
        .finally(() => setIsLoading(false));
    };

    // On mount, if 2FA enabled, fetch info but do NOT require password confirmation to view
    useEffect(() => {
        if (user?.totp_two_factor_enabled) {
            setShowInfoPasswordModal(true);
        }
    }, []);

    return (
        <div className="space-y-6">
            {/* Dialogue for success/error messages */}
            <Dialogue
                isOpen={dialogue.isOpen}
                type={dialogue.type}
                title={dialogue.title}
                message={dialogue.message}
                onClose={() => setDialogue({ ...dialogue, isOpen: false })}
            />

            {/* Enable Password Confirm Modal */}
            <PasswordConfirmModal
                isOpen={showEnablePasswordModal}
                onClose={() => setShowEnablePasswordModal(false)}
                onConfirmed={() => {
                    setShowEnablePasswordModal(false);
                    enable2FA();
                }}
            />

            {/* Disable Password Confirm Modal */}
            <PasswordConfirmModal
                isOpen={showDisablePasswordModal}
                onClose={() => setShowDisablePasswordModal(false)}
                onConfirmed={(password) => disable2FAConfirmed(password)}
            />

            {/* Fetch Password Recovery and Code Info */}
            <PasswordConfirmModal
                isOpen={showInfoPasswordModal}
                onClose={() => setShowInfoPasswordModal(false)}
                onConfirmed={() => {
                    setShowInfoPasswordModal(false);
                    fetch2FAInfo();
                }}
            />

            {!user?.totp_two_factor_enabled ? (
                <div>
                    <p className="mb-4 text-[0.95rem] text-ink-soft">
                        You have not enabled authenticator-based two-factor authentication.
                    </p>
                    <button
                        onClick={() => setShowEnablePasswordModal(true)}
                        className="bs-btn-primary"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Please wait...' : 'Enable TOTP 2FA'}
                    </button>
                </div>
            ) : (
                <>
                    <div>
                        <h4 className="text-[0.95rem] font-medium text-ink">Authenticator QR code</h4>
                        <p className="mt-0.5 text-sm text-ink-muted">
                            Always scan Authenticator QR Code in light mode.
                        </p>
                        {qrCode ? (
                            <div dangerouslySetInnerHTML={{ __html: qrCode }} className="mt-4 inline-block rounded-lg bg-white p-3 shadow-card" />
                        ) : (
                            <p className="mt-3 text-sm text-ink-muted">Loading QR code...</p>
                        )}
                    </div>

                    <div>
                        <h4 className="text-[0.95rem] font-medium text-ink">Recovery codes</h4>
                        <p className="mt-0.5 text-sm text-ink-muted">
                            Save Recovery Codes for next Login.
                        </p>
                        {recoveryCodes.length > 0 ? (
                            <ul className="mt-3 max-w-md divide-y divide-line rounded-lg bg-surface-muted px-4 py-1 text-sm text-ink">
                                {recoveryCodes.map((code, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-center justify-between py-2 font-mono"
                                    >
                                        {code}
                                        <button
                                            onClick={() => copyToClipboard(code)}
                                            className="ml-2 rounded-md p-1 text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                                            aria-label="Copy recovery code"
                                        >
                                            <Copy size={15} />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="mt-3 text-sm text-ink-muted">Loading recovery codes...</p>
                        )}

                        <button
                            onClick={regenerateCodes}
                            className="mt-3 text-sm font-medium text-ink hover:underline"
                        >
                            Regenerate Recovery Codes
                        </button>
                    </div>

                    <button
                        onClick={() => setShowDisablePasswordModal(true)}
                        className="bs-btn-danger"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Please wait...' : 'Disable TOTP 2FA'}
                    </button>
                </>
            )}
        </div>
    );
}
