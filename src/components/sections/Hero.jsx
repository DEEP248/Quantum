import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SplitText from '../ui/SplitText';
import MagneticButton from '../ui/MagneticButton';
import useStore from '../../store/useStore';

export default function Hero() {
    const [loaded, setLoaded] = useState(false);
    const setStoreLoaded = useStore((s) => s.setLoaded);
    const openModal = useStore((s) => s.openModal);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoaded(true);
            setStoreLoaded();
            // Hide preloader
            const preloader = document.getElementById('preloader');
            if (preloader) preloader.classList.add('hidden');
        }, 1500);
        return () => clearTimeout(timer);
    }, [setStoreLoaded]);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Depth-based parallax layers */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at 30% 50%, rgba(180,74,255,0.08) 0%, transparent 60%)',
                }}
                animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at 70% 50%, rgba(0,212,255,0.06) 0%, transparent 60%)',
                }}
                animate={{ scale: [1.05, 1, 1.05], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Content */}
            <motion.div
                className="relative z-10 section-container text-center"
                initial={{ filter: 'blur(20px)', opacity: 0 }}
                animate={loaded ? { filter: 'blur(0px)', opacity: 1 } : {}}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Label */}
                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={loaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <span className="label text-neon-blue inline-flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                        Now Entering the Quantum Realm
                    </span>
                </motion.div>

                {/* Main heading */}
                <h1 className="heading-xl mb-6">
                    <SplitText
                        delay={0.8}
                        stagger={0.04}
                        duration={0.8}
                        triggerOnView={false}
                        className="text-white"
                    >
                        QUANTUM
                    </SplitText>
                    <br />
                    <SplitText
                        delay={1.2}
                        stagger={0.04}
                        duration={0.8}
                        triggerOnView={false}
                        className="text-gradient"
                    >
                        HORIZON
                    </SplitText>
                </h1>

                {/* Subtitle */}
                <motion.p
                    className="body-lg text-white/50 max-w-2xl mx-auto mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={loaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                >
                    Beyond the boundaries of digital experience lies a universe of
                    infinite possibilities. Immerse yourself in cinematic motion design
                    and GPU-accelerated storytelling.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    className="flex flex-wrap items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={loaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 2.2, duration: 1 }}
                >
                    <MagneticButton
                        variant="primary"
                        onClick={() => {
                            const el = document.getElementById('about');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        Explore the Universe
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                        </svg>
                    </MagneticButton>
                    <MagneticButton variant="secondary" onClick={() => openModal(null)}>
                        Discover More
                    </MagneticButton>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                    initial={{ opacity: 0 }}
                    animate={loaded ? { opacity: 1 } : {}}
                    transition={{ delay: 3, duration: 1 }}
                >
                    <motion.div
                        className="flex flex-col items-center gap-2"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <span className="label text-white/30 text-[10px]">Scroll</span>
                        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-2">
                            <motion.div
                                className="w-1 h-2 rounded-full bg-neon-violet"
                                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
}
