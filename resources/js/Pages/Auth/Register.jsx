import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import AuthSplitLayout, {
    authButton,
    authError,
    authField,
    authInput,
    authLabel,
    authLink,
    authMuted,
    authToggle,
} from '@/Layouts/AuthSplitLayout';

export default function Register({ states = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        phone_number: '',
        address: '',
        image: '',
        role: 'Organization',
        name: '',
        website: '',
        description: '',
        country: 'Nigeria',
        state: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        designation: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        setData(name, type === 'file' ? files[0] : value);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    const roleTab = (role) =>
        `-mb-px border-b-2 px-1 py-3 text-[1.05rem] font-medium transition-colors ${
            data.role === role
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-700'
        }`;

    return (
        <>
            <Head title="Register" />

            <AuthSplitLayout
                title="Get started"
                subtitle="Sign up to create an account."
                formClassName="max-w-[34rem]"
            >
                {Object.values(errors).length > 0 && (
                    <div className="mb-6 space-y-1 rounded-[0.6rem] bg-red-50 px-4 py-3 text-sm text-red-700">
                        {Object.values(errors).map((error, i) => (
                            <div key={i}>{error}</div>
                        ))}
                    </div>
                )}

                <form className="space-y-5" onSubmit={submit} encType="multipart/form-data">
                    {/* User type toggle bar */}
                    <div>
                        <p className="text-[0.95rem] text-slate-600">Let us know who you are.</p>
                        <div className="mt-1 flex gap-8 border-b border-slate-200">
                            <button
                                type="button"
                                onClick={() => setData('role', 'Organization')}
                                className={roleTab('Organization')}
                            >
                                Organization
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('role', 'Researcher')}
                                className={roleTab('Researcher')}
                            >
                                Researcher
                            </button>
                        </div>

                        {errors.role && <div className={authError}>{errors.role}</div>}
                    </div>

                    <div>
                        <label htmlFor="email" className={authLabel}>Email</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={handleChange}
                            className={authField(!!errors.email)}
                            required
                        />
                        {errors.email && <div className={authError}>{errors.email}</div>}
                    </div>

                    <div>
                        <label htmlFor="phone_number" className={authLabel}>Phone number</label>
                        <input
                            id="phone_number"
                            type="tel"
                            name="phone_number"
                            value={data.phone_number}
                            onChange={handleChange}
                            className={authField(!!errors.phone_number)}
                            required
                        />
                        {errors.phone_number && <div className={authError}>{errors.phone_number}</div>}
                    </div>

                    <div>
                        <label htmlFor="address" className={authLabel}>Address</label>
                        <input
                            id="address"
                            type="text"
                            name="address"
                            value={data.address}
                            onChange={handleChange}
                            className={authField(!!errors.address)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="image" className={authLabel}>Upload image</label>
                        <input
                            id="image"
                            type="file"
                            name="image"
                            onChange={handleChange}
                            className="block w-full text-sm text-slate-600 file:mr-4 file:cursor-pointer file:rounded-[0.6rem] file:border-0 file:bg-[#f1f4f8] file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-slate-700 hover:file:bg-slate-200"
                        />
                        {errors.image && <div className={authError}>{errors.image}</div>}
                    </div>

                    {/* ORGANIZATION FIELDS */}
                    {data.role === 'Organization' && (
                        <>
                            <div>
                                <label htmlFor="name" className={authLabel}>Organization name</label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    onChange={handleChange}
                                    className={authField(!!errors.name)}
                                />
                                {errors.name && <div className={authError}>{errors.name}</div>}
                            </div>

                            <div>
                                <label htmlFor="website" className={authLabel}>Website</label>
                                <input
                                    id="website"
                                    type="text"
                                    name="website"
                                    value={data.website}
                                    onChange={handleChange}
                                    className={authField(!!errors.website)}
                                />
                                {errors.website && <div className={authError}>{errors.website}</div>}
                            </div>

                            <div>
                                <label htmlFor="description" className={authLabel}>Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={data.description}
                                    onChange={handleChange}
                                    rows={3}
                                    className={authField(!!errors.description)}
                                />
                                {errors.description && <div className={authError}>{errors.description}</div>}
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="country" className={authLabel}>Country</label>
                                    <input
                                        id="country"
                                        type="text"
                                        name="country"
                                        value={data.country}
                                        readOnly
                                        className={`${authInput} cursor-not-allowed text-slate-500`}
                                    />
                                    {errors.country && <div className={authError}>{errors.country}</div>}
                                </div>

                                <div>
                                    <label htmlFor="state" className={authLabel}>State</label>
                                    <select
                                        id="state"
                                        name="state"
                                        value={data.state}
                                        onChange={e => setData('state', e.target.value)}
                                        className={`${authField(!!errors.state)} pr-10`}
                                    >
                                        <option value="">Select your state</option>
                                        {states.map((state) => (
                                            <option key={state} value={state}>
                                                {state}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.state && <div className={authError}>{errors.state}</div>}
                                </div>
                            </div>
                        </>
                    )}

                    {/* RESEARCHER FIELDS */}
                    {data.role === 'Researcher' && (
                        <>
                            <div>
                                <label htmlFor="first_name" className={authLabel}>First name</label>
                                <input
                                    id="first_name"
                                    type="text"
                                    name="first_name"
                                    value={data.first_name}
                                    onChange={handleChange}
                                    className={authField(!!errors.first_name)}
                                />
                                {errors.first_name && <div className={authError}>{errors.first_name}</div>}
                            </div>

                            <div>
                                <label htmlFor="middle_name" className={authLabel}>Middle name</label>
                                <input
                                    id="middle_name"
                                    type="text"
                                    name="middle_name"
                                    value={data.middle_name}
                                    onChange={handleChange}
                                    className={authField(!!errors.middle_name)}
                                />
                                {errors.middle_name && <div className={authError}>{errors.middle_name}</div>}
                            </div>

                            <div>
                                <label htmlFor="last_name" className={authLabel}>Last name</label>
                                <input
                                    id="last_name"
                                    type="text"
                                    name="last_name"
                                    value={data.last_name}
                                    onChange={handleChange}
                                    className={authField(!!errors.last_name)}
                                />
                                {errors.last_name && <div className={authError}>{errors.last_name}</div>}
                            </div>

                            <div>
                                <label htmlFor="designation" className={authLabel}>Designation</label>
                                <input
                                    id="designation"
                                    type="text"
                                    name="designation"
                                    value={data.designation}
                                    onChange={handleChange}
                                    className={authField(!!errors.designation)}
                                />
                                {errors.designation && <div className={authError}>{errors.designation}</div>}
                            </div>
                        </>
                    )}

                    {/* Password Fields */}
                    <div>
                        <label htmlFor="password" className={authLabel}>Password</label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={data.password}
                                onChange={handleChange}
                                className={`${authField(!!errors.password)} pr-12`}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={authToggle}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        {errors.password && <div className={authError}>{errors.password}</div>}
                    </div>

                    <div>
                        <label htmlFor="password_confirmation" className={authLabel}>Confirm password</label>
                        <div className="relative">
                            <input
                                id="password_confirmation"
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="password_confirmation"
                                value={data.password_confirmation}
                                onChange={handleChange}
                                className={`${authField(!!errors.password_confirmation)} pr-12`}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className={authToggle}
                                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                            >
                                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        {errors.password_confirmation && <div className={authError}>{errors.password_confirmation}</div>}
                    </div>

                    <button type="submit" disabled={processing} className={authButton}>
                        {processing ? 'Please wait...' : 'Register'}
                    </button>
                </form>

                <p className={`mt-8 ${authMuted}`}>
                    Already have an account?{' '}
                    <Link href="/login" className={authLink}>
                        Sign in
                    </Link>
                </p>

                <p className="mt-6 text-center text-sm leading-relaxed text-slate-500">
                    By continuing, you agree to Bluestrike&apos;s{' '}
                    <Link href={route('terms')} className="text-slate-700 underline underline-offset-4 hover:text-slate-900">
                        Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href={route('privacy')} className="text-slate-700 underline underline-offset-4 hover:text-slate-900">
                        Privacy Policy
                    </Link>.
                </p>
            </AuthSplitLayout>
        </>
    );
}

