import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../../store/useStore';

export default function ThemeToggle() {
    const theme = useStore((s) => s.theme);
    const toggleTheme = useStore((s) => s.toggleTheme);

    return (
        <motion.button
            onClick={toggleTheme}
            className="relative w-14 h-7 rounded-full glass border border-white/10 p-1 flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
            <motion.div
                className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                    background: theme === 'dark'
                        ? 'linear-gradient(135deg, #b44aff, #00d4ff)'
                        : 'linear-gradient(135deg, #ff9d00, #ff5e00)',
                }}
                animate={{ x: theme === 'dark' ? 0 : 24 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            >
                <AnimatePresence mode="wait">
                    {theme === 'dark' ? (
                        <motion.svg
                            key="moon"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="white"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </motion.svg>
                    ) : (
                        <motion.svg
                            key="sun"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="white"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <circle cx="12" cy="12" r="5" />
                            <line x1="12" y1="1" x2="12" y2="3" stroke="white" strokeWidth="2" />
                            <line x1="12" y1="21" x2="12" y2="23" stroke="white" strokeWidth="2" />
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="white" strokeWidth="2" />
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="white" strokeWidth="2" />
                            <line x1="1" y1="12" x2="3" y2="12" stroke="white" strokeWidth="2" />
                            <line x1="21" y1="12" x2="23" y2="12" stroke="white" strokeWidth="2" />
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="white" strokeWidth="2" />
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="white" strokeWidth="2" />
                        </motion.svg>
                    )}
                </AnimatePresence>
            </motion.div>
        </motion.button>
    );
}
