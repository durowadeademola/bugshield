import { Link } from '@inertiajs/react';

/*
 * Split-screen auth layout, matching Blueflow's login look (theme.css
 * `.fi-simple-*` / `.bf-auth-*`): the form sits straight on a white half with
 * the wordmark pinned top-left; an indigo panel with soft radial glows and a
 * short tagline fills the right half from the lg breakpoint up.
 *
 * The palette is fixed light on purpose (same in light and dark mode), so the
 * classes below use literal colours rather than the theme-aware tokens.
 */

// Shared class strings for the auth forms, so every page renders identical fields.
export const authLabel = 'mb-2 block text-[0.95rem] font-normal text-slate-600';

const authInputBase =
    'block w-full rounded-[0.6rem] border-0 bg-[#f1f4f8] px-4 py-3.5 text-[1.05rem] text-slate-900 shadow-none ' +
    'placeholder:text-slate-500 focus:outline-none autofill:shadow-[inset_0_0_0_100px_#f1f4f8]';

export const authInput = `${authInputBase} focus:ring-2 focus:ring-blue-700`;

// Input class with a thin red outline when the field has a validation error.
export const authField = (hasError = false) =>
    hasError ? `${authInputBase} ring-1 ring-red-600 focus:ring-red-600` : authInput;

export const authError = 'mt-1.5 text-sm text-red-600';

export const authButton =
    'mt-2 inline-flex w-full items-center justify-center rounded-[0.6rem] bg-auth-panel px-4 py-3.5 text-[1.05rem] font-semibold text-white ' +
    'transition-colors hover:bg-auth-panel-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ' +
    'disabled:cursor-not-allowed disabled:opacity-60';

export const authLink = 'font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-800';

export const authMuted = 'text-center text-[0.95rem] text-slate-500';

export const authStatus = 'rounded-[0.6rem] bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700';

// Eye/eye-off button that sits inside a password field (wrap the input in `relative`).
export const authToggle =
    'absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 transition-colors hover:text-slate-700 focus:outline-none focus-visible:text-slate-900';

const PANEL_BACKGROUND =
    'radial-gradient(640px 460px at 85% 8%, rgb(255 255 255 / 0.10), transparent 70%), ' +
    'radial-gradient(560px 420px at 8% 96%, rgb(96 165 250 / 0.20), transparent 70%), ' +
    '#2c3a8f';

export default function AuthSplitLayout({
    title,
    subtitle,
    children,
    asideTitle = 'Find bugs. Secure Africa.',
    asideText = 'Bug bounty programmes that connect African organisations with trusted security researchers.',
    showIllustration = true,
    formClassName = 'max-w-[30rem]',
}) {
    return (
        <div className="flex min-h-screen bg-white text-slate-900 [color-scheme:light]">
            {/* Form half */}
            <div className="relative flex w-full flex-col lg:w-[45%] lg:flex-none">
                <Link
                    href="/"
                    className="absolute left-6 top-6 inline-flex items-center gap-2.5 font-display text-[1.6rem] font-semibold tracking-display text-slate-900 sm:left-10 sm:top-9 sm:text-[1.75rem]"
                >
                    <img
                        src="/images/bluestrike-logo.png"
                        alt=""
                        className="h-9 w-9 rounded-lg object-cover"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                    Bluestrike
                </Link>

                <main className="flex flex-1 items-center justify-center">
                    <div className={`w-full px-6 pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-28 ${formClassName}`}>
                        {(title || subtitle) && (
                            <header className="mb-8">
                                {title && (
                                    <h1 className="font-display text-[2.1rem] font-semibold leading-[1.15] tracking-display text-slate-900 sm:text-[2.4rem]">
                                        {title}
                                    </h1>
                                )}
                                {subtitle && <p className="mt-2.5 text-lg text-slate-500">{subtitle}</p>}
                            </header>
                        )}

                        {children}
                    </div>
                </main>
            </div>

            {/* Indigo panel (lg and up) */}
            <aside
                className="relative hidden overflow-hidden lg:block lg:flex-1"
                style={{ background: PANEL_BACKGROUND }}
                aria-hidden="true"
            >
                <div className="sticky top-0 flex h-screen flex-col justify-center px-16 py-16 xl:px-20">
                    <p className="max-w-[36rem] font-display text-[2.6rem] font-semibold leading-[1.15] tracking-display text-white">
                        {asideTitle}
                    </p>
                    {asideText && (
                        <p className="mt-4 max-w-[34rem] text-[1.15rem] leading-relaxed text-white/75">{asideText}</p>
                    )}
                    {showIllustration && (
                        <img
                            src="/images/bluestrike-illustration_2.png"
                            alt=""
                            className="mt-10 aspect-square w-full max-w-[min(26rem,42vh)] rounded-[1.75rem] border-[0.5rem] border-white object-cover shadow-[0_24px_64px_-16px_rgb(10_15_50_/_0.55)]"
                        />
                    )}
                </div>
            </aside>
        </div>
    );
}
