import { useState, useRef, useEffect } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { Bell, Sun, Moon, LogOut, User, ChevronDown, AlertTriangle, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Dialogue from '@/Components/Dialogue';

function timeAgo(dateStr) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
}

function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
}

export default function TopBar({ user, darkMode, toggleDarkMode }) {
    const [profileOpen, setProfileOpen]   = useState(false);
    const [bellOpen, setBellOpen]         = useState(false);
    const [logoutOpen, setLogoutOpen]     = useState(false);
    const profileRef  = useRef(null);
    const bellRef     = useRef(null);
    const { url }     = usePage();

    const roles        = user?.roles || [];
    const isOrg        = roles.includes('organization');
    const isResearcher = roles.includes('researcher');
    const isAnalyst    = roles.includes('analyst');
    const isTeam       = roles.includes('team');

    let displayName = user?.name ?? 'User';
    let initials    = 'U';
    if (isOrg)        { displayName = user?.organization?.name ?? displayName; }
    else if (isResearcher) { displayName = user?.researcher?.first_name ?? displayName; }
    else if (isAnalyst)    { displayName = user?.analyst?.first_name ?? displayName; }
    else if (isTeam)       { displayName = user?.team?.first_name ?? displayName; }
    initials = displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

    const notifications     = user?.notifications ?? [];
    const unreadCount       = user?.unreadNotifications ?? 0;

    useEffect(() => {
        const handler = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
            if (bellRef.current   && !bellRef.current.contains(e.target))     setBellOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const markAllRead = () => {
        router.post('/notifications/update', {}, { preserveScroll: true });
        setBellOpen(false);
    };

    return (
        <>
            <header className="h-14 flex-shrink-0 flex items-center justify-between px-6 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
                {/* Left: greeting */}
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 hidden sm:block">
                    {getGreeting()}, <span className="text-gray-900 dark:text-white font-semibold">{displayName}</span>
                </p>

                {/* Right: actions */}
                <div className="flex items-center gap-1 ml-auto">
                    {/* Dark mode */}
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        title={darkMode ? 'Light mode' : 'Dark mode'}
                    >
                        {darkMode ? <Sun size={17} /> : <Moon size={17} />}
                    </button>

                    {/* Notifications */}
                    <div className="relative" ref={bellRef}>
                        <button
                            onClick={() => setBellOpen(o => !o)}
                            className="relative p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                            <Bell size={17} />
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900" />
                            )}
                        </button>

                        <AnimatePresence>
                            {bellOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-0 top-full mt-2 w-80 max-h-96 overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 z-50"
                                >
                                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</p>
                                            {unreadCount > 0 && (
                                                <span className="text-xs font-bold text-white bg-blue-600 rounded-full px-1.5 py-0.5">{unreadCount}</span>
                                            )}
                                        </div>
                                        {unreadCount > 0 && (
                                            <button onClick={markAllRead} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                                                <Check size={11} /> Mark all read
                                            </button>
                                        )}
                                    </div>

                                    {notifications.length === 0 ? (
                                        <div className="px-4 py-8 text-center">
                                            <Bell size={24} className="mx-auto text-gray-300 mb-2" />
                                            <p className="text-sm text-gray-400">No notifications yet</p>
                                        </div>
                                    ) : (
                                        <div className="divide-y divide-gray-50 dark:divide-gray-800">
                                            {notifications.map(n => (
                                                <div
                                                    key={n.id}
                                                    className={`px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${!n.read_at ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                                                >
                                                    <div className="flex items-start gap-2">
                                                        {!n.read_at && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />}
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-xs text-gray-700 dark:text-gray-300 line-clamp-2">
                                                                {n.data?.message ?? 'New notification'}
                                                            </p>
                                                            <p className="text-[11px] text-gray-400 mt-0.5">{timeAgo(n.created_at)}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Profile */}
                    <div className="relative ml-1" ref={profileRef}>
                        <button
                            onClick={() => setProfileOpen(o => !o)}
                            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white">
                                {initials}
                            </div>
                            <ChevronDown size={14} className="text-gray-400" />
                        </button>

                        <AnimatePresence>
                            {profileOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 z-50 overflow-hidden"
                                >
                                    <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                                        <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">{displayName}</p>
                                        <p className="text-[11px] text-gray-400">{user?.email}</p>
                                    </div>
                                    <Link
                                        href="/profile"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        <User size={15} className="text-gray-400" /> Profile & Settings
                                    </Link>
                                    <button
                                        onClick={() => { setProfileOpen(false); setLogoutOpen(true); }}
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                    >
                                        <LogOut size={15} /> Log Out
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </header>

            <Dialogue
                isOpen={logoutOpen}
                onClose={() => setLogoutOpen(false)}
                type="confirm"
                title="Log Out"
                message="Are you sure you want to log out?"
                icon={<AlertTriangle className="text-orange-500 w-8 h-8" />}
                onConfirm={() => router.post('/logout')}
            />
        </>
    );
}
