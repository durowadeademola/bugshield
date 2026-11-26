import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

// Theme-aware colour tokens. Values live as RGB triplets in resources/css/app.css
// (:root for light, .dark for dark), so `bg-surface`, `text-ink`, `border-line`
// etc. switch with the theme on their own — no `dark:` variant needed.
const token = (name) => `rgb(var(--bs-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            // Same type pairing as Blueflow: Inter for body copy, Clash Display
            // for headlines (self-hosted under public/fonts/clash-display).
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
                display: ['"Clash Display"', '"Bricolage Grotesque"', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                // Blueflow's panel accent — the only strong colour in the app shell.
                navy: {
                    DEFAULT: '#1e2a4a',
                    hover: '#2a3961',
                },
                // Indigo used on the split auth screens' right-hand panel.
                'auth-panel': {
                    DEFAULT: '#2c3a8f',
                    hover: '#3646a8',
                },
                canvas: token('canvas'),
                surface: {
                    DEFAULT: token('surface'),
                    muted: token('surface-muted'),
                },
                line: {
                    DEFAULT: token('line'),
                    input: token('input-line'),
                },
                ink: {
                    DEFAULT: token('ink'),
                    soft: token('ink-soft'),
                    muted: token('ink-muted'),
                },
            },
            borderRadius: {
                card: '0.875rem',
            },
            boxShadow: {
                // Hairline border drawn as a shadow (Blueflow's card look).
                card: '0 0 0 1px rgb(var(--bs-line)), 0 1px 2px rgb(15 23 42 / 0.04)',
                pop: '0 0 0 1px rgb(var(--bs-line)), 0 12px 32px -8px rgb(15 23 42 / 0.18)',
            },
            letterSpacing: {
                display: '-0.02em',
            },
        },
    },

    plugins: [forms],
};
