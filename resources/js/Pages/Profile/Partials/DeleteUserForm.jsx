import DangerButton from '@/Components/DangerButton';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';
import Dialogue from '@/Components/Dialogue';

export default function DeleteUserForm({ className = '' }) {
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => {
        setShowConfirmModal(true);
    };

    const deleteUser = () => {
        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current?.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setShowConfirmModal(false);
        clearErrors();
        reset();
    };

    return (
        <section className="bs-card">
            <header className="bs-card-header">
                <div>
                    <h2 className="bs-card-title">Delete account</h2>
                    <p className="bs-card-desc">
                        Once your account is deleted, all of its resources and data
                        will be permanently deleted. Before deleting your account,
                        please download any data or information that you wish to
                        retain.
                    </p>
                </div>
            </header>

            <div className={`p-6 ${className}`}>
                <DangerButton onClick={confirmUserDeletion}>
                    Delete account
                </DangerButton>
            </div>

            <Dialogue
                isOpen={showConfirmModal}
                onClose={closeModal}
                onConfirm={deleteUser}
                confirmText="Delete Account"
                type="confirm"
                title="Are you sure you want to delete your account?"
                message={
                    <>
                        Once your account is deleted, all resources and data will be lost. Bluestrike would not recover your account. <br />
                        Please enter your password to confirm.
                        <span className="mt-5 block text-left">
                            <input
                                type="password"
                                name="password"
                                ref={passwordInput}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="bs-input"
                                placeholder="Password"
                            />
                            {errors.password && (
                                <span className="bs-input-error block">{errors.password}</span>
                            )}
                        </span>
                    </>
                }
            />
        </section>
    );
}
