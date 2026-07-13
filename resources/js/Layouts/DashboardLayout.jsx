import Sidebar from '@/Components/Sidebar';
import TopBar from '@/Components/TopBar';
import { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';

export default function DashboardLayout({ children }) {
    const [darkMode, setDarkMode] = useState(() => {
        try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
    });
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
        try { localStorage.setItem('theme', darkMode ? 'dark' : 'light'); } catch {}
    }, [darkMode]);

    const { auth } = usePage().props;
    const user = auth?.user;

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
            <Sidebar
                user={user}
                isCollapsed={isSidebarCollapsed}
                setIsCollapsed={setIsSidebarCollapsed}
            />

            <div className="flex flex-col flex-1 overflow-hidden min-w-0">
                <TopBar
                    user={user}
                    darkMode={darkMode}
                    toggleDarkMode={() => setDarkMode(d => !d)}
                />
                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
