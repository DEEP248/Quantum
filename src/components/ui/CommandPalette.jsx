import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../../store/useStore';

const commands = [
    { id: 'home', label: 'Go to Home', icon: '🏠', section: 'hero' },
    { id: 'about', label: 'Go to About', icon: '📖', section: 'about' },
    { id: 'features', label: 'Go to Features', icon: '✨', section: 'features' },
    { id: 'showcase', label: 'Go to Showcase', icon: '🎬', section: 'showcase' },
    { id: 'stats', label: 'View Stats', icon: '📊', section: 'stats' },
    { id: 'theme', label: 'Toggle Theme', icon: '🌙', action: 'toggleTheme' },
    { id: 'top', label: 'Scroll to Top', icon: '⬆️', action: 'scrollTop' },
];

export default function CommandPalette() {
    const isOpen = useStore((s) => s.commandPaletteOpen);
    const setOpen = useStore((s) => s.setCommandPaletteOpen);
    const toggleTheme = useStore((s) => s.toggleTheme);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef(null);

    const filtered = commands.filter((cmd) =>
        cmd.label.toLowerCase().includes(query.toLowerCase())
    );

    useEffect(() => {
        const handleKey = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setOpen(!isOpen);
            }
            if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen, setOpen]);

    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((prev) => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter' && filtered[selectedIndex]) {
            executeCommand(filtered[selectedIndex]);
        }
    }, [filtered, selectedIndex]);

    const executeCommand = (cmd) => {
        if (cmd.action === 'toggleTheme') {
            toggleTheme();
        } else if (cmd.action === 'scrollTop') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (cmd.section) {
            const el = document.getElementById(cmd.section);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        setOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                    />

                    {/* Palette */}
                    <motion.div
                        className="fixed top-[20%] left-1/2 z-[10000] w-full max-w-lg"
                        initial={{ opacity: 0, y: -20, x: '-50%', scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
                        exit={{ opacity: 0, y: -20, x: '-50%', scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                            {/* Input */}
                            <div className="flex items-center px-4 border-b border-white/5">
                                <svg
                                    className="w-5 h-5 text-white/40 mr-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    className="w-full py-4 bg-transparent text-white placeholder-white/30 outline-none font-body text-base"
                                    placeholder="Type a command..."
                                    value={query}
                                    onChange={(e) => {
                                        setQuery(e.target.value);
                                        setSelectedIndex(0);
                                    }}
                                    onKeyDown={handleKeyDown}
                                />
                                <kbd className="hidden md:flex items-center gap-1 text-xs text-white/30 font-mono bg-white/5 px-2 py-1 rounded">
                                    ESC
                                </kbd>
                            </div>

                            {/* Results */}
                            <div className="max-h-64 overflow-y-auto py-2">
                                {filtered.length === 0 ? (
                                    <div className="px-4 py-8 text-center text-white/30 font-body">
                                        No commands found
                                    </div>
                                ) : (
                                    filtered.map((cmd, i) => (
                                        <motion.button
                                            key={cmd.id}
                                            className={`
                        w-full text-left px-4 py-3 flex items-center gap-3
                        transition-colors duration-150 cursor-pointer
                        ${i === selectedIndex
                                                    ? 'bg-white/10 text-white'
                                                    : 'text-white/60 hover:bg-white/5 hover:text-white'}
                      `}
                                            onClick={() => executeCommand(cmd)}
                                            onMouseEnter={() => setSelectedIndex(i)}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.03 }}
                                        >
                                            <span className="text-lg">{cmd.icon}</span>
                                            <span className="font-body text-sm">{cmd.label}</span>
                                        </motion.button>
                                    ))
                                )}
                            </div>

                            {/* Footer */}
                            <div className="px-4 py-2 border-t border-white/5 flex items-center gap-4 text-xs text-white/20 font-mono">
                                <span>↑↓ Navigate</span>
                                <span>↵ Select</span>
                                <span>ESC Close</span>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
