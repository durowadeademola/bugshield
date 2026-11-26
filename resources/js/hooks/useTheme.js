import { useEffect, useState } from 'react';

// Same key Filament's own dark-mode JS reads/writes under /admin, so toggling
// the theme here carries over into the admin panel (and back again).
const STORAGE_KEY = 'theme';

function getStoredTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
        return 'light';
    }
}

function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Storage disabled — the toggle still works for this page view.
    }
}

/**
 * Site-wide light/dark toggle. Light by default; persisted in localStorage and
 * applied as a `dark` class on <html> (see the pre-paint script in
 * app.blade.php), so it survives Inertia page navigations.
 */
export function useTheme() {
    const [theme, setTheme] = useState(getStoredTheme);

    useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    return {
        theme,
        isDark: theme === 'dark',
        toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    };
}
