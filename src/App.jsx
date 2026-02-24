import React, { Suspense, lazy } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useTransform } from 'framer-motion';
import useMousePosition from './hooks/useMousePosition';
import useLenis from './hooks/useLenis';
import useStore from './store/useStore';

// Eagerly loaded critical components
import Scene from './components/canvas/Scene';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';
import ThemeToggle from './components/ui/ThemeToggle';
import CommandPalette from './components/ui/CommandPalette';
import Modal from './components/ui/Modal';
import Hero from './components/sections/Hero';

// Lazy loaded below-fold sections
const About = lazy(() => import('./components/sections/About'));
const Features = lazy(() => import('./components/sections/Features'));
const Showcase = lazy(() => import('./components/sections/Showcase'));
const Stats = lazy(() => import('./components/sections/Stats'));
const Testimonials = lazy(() => import('./components/sections/Testimonials'));
const Footer = lazy(() => import('./components/sections/Footer'));

// Section loading fallback
function SectionFallback() {
    return (
        <div className="min-h-[50vh] flex items-center justify-center">
            <motion.div
                className="w-8 h-8 rounded-full border-2 border-neon-violet/30 border-t-neon-violet"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
        </div>
    );
}

export default function App() {
    const { normalized } = useMousePosition();
    const { scrollProgress } = useLenis();
    const toggleCommandPalette = useStore((s) => s.toggleCommandPalette);

    // Optimized background colors
    const bgColor1 = useTransform(scrollProgress, [0, 1], [3, 5]);
    const bgColor2 = useTransform(scrollProgress, [0, 1], [2, 5]);
    const bgColor3 = useTransform(scrollProgress, [0, 1], [3, 4]);

    const backgroundTemplate = useMotionTemplate`
    linear-gradient(
      180deg,
      hsl(260, 80%, ${bgColor1}%) 0%,
      hsl(240, 70%, ${bgColor2}%) 50%,
      hsl(260, 80%, ${bgColor3}%) 100%
    )
  `;

    return (
        <motion.div className="relative min-h-screen" style={{ background: backgroundTemplate }}>
            {/* Noise overlay */}
            <div className="noise-overlay" />

            {/* Custom cursor */}
            <CustomCursor />

            {/* Scroll progress */}
            <ScrollProgress />

            {/* Navigation bar */}
            <motion.nav
                className="fixed top-0 left-0 right-0 z-[9996] px-6 md:px-10 py-4"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ delay: 2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <motion.a
                        href="#hero"
                        className="font-display font-extrabold text-lg tracking-tight"
                        whileHover={{ scale: 1.05 }}
                    >
                        <span className="text-gradient">QH</span>
                        <span className="text-white/40 font-normal ml-1 text-sm hidden md:inline">Quantum Horizon</span>
                    </motion.a>

                    {/* Nav links */}
                    <div className="hidden md:flex items-center gap-8">
                        {['About', 'Features', 'Showcase', 'Stats'].map((item) => (
                            <motion.a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-sm text-white/40 hover:text-white transition-colors duration-300 font-body"
                                whileHover={{ y: -2 }}
                                transition={{ duration: 0.2 }}
                            >
                                {item}
                            </motion.a>
                        ))}
                    </div>

                    {/* Right controls */}
                    <div className="flex items-center gap-3">
                        {/* Command palette trigger */}
                        <motion.button
                            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-xs text-white/30 font-mono border border-white/5 hover:border-white/10 transition-colors"
                            onClick={toggleCommandPalette}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="M21 21l-4.35-4.35" />
                            </svg>
                            <span>Search</span>
                            <kbd className="bg-white/5 px-1 rounded text-[10px]">⌘K</kbd>
                        </motion.button>

                        <ThemeToggle />
                    </div>
                </div>
            </motion.nav>

            {/* WebGL Scene */}
            <Scene
                mouseX={normalized.x}
                mouseY={normalized.y}
                scrollProgress={scrollProgress}
                className="fixed inset-0"
            />

            {/* Page content */}
            <main className="relative z-10">
                <Hero />

                <Suspense fallback={<SectionFallback />}>
                    <About />
                </Suspense>

                <Suspense fallback={<SectionFallback />}>
                    <Features />
                </Suspense>

                <Suspense fallback={<SectionFallback />}>
                    <Showcase />
                </Suspense>

                <Suspense fallback={<SectionFallback />}>
                    <Stats />
                </Suspense>

                <Suspense fallback={<SectionFallback />}>
                    <Testimonials />
                </Suspense>

                <Suspense fallback={<SectionFallback />}>
                    <Footer />
                </Suspense>
            </main>

            {/* Overlays */}
            <CommandPalette />
            <Modal />
        </motion.div>
    );
}

