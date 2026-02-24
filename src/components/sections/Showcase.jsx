import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap, ScrollTrigger } from '../../utils/animations';
import SplitText from '../ui/SplitText';

const showcaseItems = [
    {
        title: 'Nebula Interface',
        subtitle: 'UI DESIGN',
        description: 'A cosmos-inspired dashboard that brings data to life through animated star maps and real-time constellation mapping.',
        gradient: 'from-purple-600 via-violet-500 to-indigo-600',
        accent: '#b44aff',
    },
    {
        title: 'Synapse Engine',
        subtitle: 'NEURAL TECH',
        description: 'Bio-digital feedback system that creates a symbiotic bond between human intuition and machine intelligence.',
        gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
        accent: '#00d4ff',
    },
    {
        title: 'Prism Gateway',
        subtitle: 'WEB3 PORTAL',
        description: 'Decentralized access layer with quantum-encrypted pathways leading to the metaverse frontier.',
        gradient: 'from-pink-500 via-rose-500 to-violet-500',
        accent: '#ff2d95',
    },
    {
        title: 'Void Scanner',
        subtitle: 'DEEP SPACE',
        description: 'Real-time cosmic anomaly detection system powered by gravitational wave analysis and dark matter sensors.',
        gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
        accent: '#00ff88',
    },
];

export default function Showcase() {
    const containerRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current;
            if (!track) return;

            const totalScroll = track.scrollWidth - window.innerWidth;

            gsap.to(track, {
                x: -totalScroll,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: () => `+=${totalScroll}`,
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="showcase" ref={containerRef} className="relative overflow-hidden">
            {/* Background */}
            <div
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(6,6,14,0.8) 50%, transparent 100%)',
                }}
            />

            {/* Header (pinned with section) */}
            <div className="relative z-10 pt-20 pb-10 px-6 md:px-16">
                <motion.span
                    className="label text-neon-blue mb-4 block"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    [ 03 — Showcase ]
                </motion.span>
                <h2 className="heading-lg">
                    <SplitText type="words" stagger={0.05} className="text-white">
                        Beyond imagination
                    </SplitText>
                </h2>
            </div>

            {/* Horizontal scroll track */}
            <div
                ref={trackRef}
                className="relative z-10 flex items-center gap-8 px-6 md:px-16 pb-20"
                style={{ width: 'max-content' }}
            >
                {showcaseItems.map((item, i) => (
                    <motion.div
                        key={i}
                        className="flex-shrink-0 w-[80vw] md:w-[60vw] lg:w-[45vw] group"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                    >
                        <div className="relative rounded-3xl overflow-hidden glass border border-white/5 hover:border-white/10 transition-all duration-500">
                            {/* Visual area */}
                            <div className={`relative h-[50vh] bg-gradient-to-br ${item.gradient} overflow-hidden`}>
                                {/* Animated mesh overlay */}
                                <div className="absolute inset-0 opacity-30">
                                    <svg className="w-full h-full" viewBox="0 0 400 300">
                                        <defs>
                                            <pattern id={`grid-${i}`} width="40" height="40" patternUnits="userSpaceOnUse">
                                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                                            </pattern>
                                        </defs>
                                        <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
                                    </svg>
                                </div>

                                {/* Center element */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                        className="text-8xl md:text-9xl font-display font-black text-white/10 select-none"
                                        whileHover={{ scale: 1.1, color: 'rgba(255,255,255,0.2)' }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        {String(i + 1).padStart(2, '0')}
                                    </motion.div>
                                </div>

                                {/* Floating particles */}
                                {[...Array(5)].map((_, j) => (
                                    <motion.div
                                        key={j}
                                        className="absolute w-1 h-1 rounded-full bg-white/40"
                                        style={{
                                            top: `${20 + j * 15}%`,
                                            left: `${10 + j * 20}%`,
                                        }}
                                        animate={{
                                            y: [0, -20, 0],
                                            opacity: [0.2, 0.8, 0.2],
                                        }}
                                        transition={{
                                            duration: 3 + j,
                                            repeat: Infinity,
                                            delay: j * 0.5,
                                        }}
                                    />
                                ))}
                            </div>

                            {/* Content */}
                            <div className="p-8">
                                <span className="label text-white/30 mb-2 block">{item.subtitle}</span>
                                <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-3 group-hover:text-gradient transition-all duration-500">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-white/40 leading-relaxed max-w-md">
                                    {item.description}
                                </p>

                                {/* Accent line */}
                                <motion.div
                                    className="mt-6 h-[2px] w-16 group-hover:w-32 transition-all duration-700"
                                    style={{ background: item.accent }}
                                />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
