import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import SplitText from '../ui/SplitText';

const features = [
    {
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
        ),
        title: 'Quantum Layers',
        desc: 'Multi-dimensional rendering engine with real-time depth computation and infinite scalability across parallel processing nodes.',
        color: 'violet',
    },
    {
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
            </svg>
        ),
        title: 'Photon Engine',
        desc: 'GPU-accelerated ray tracing simulation with volumetric lighting effects and dynamic shadow casting for hyper-realistic visuals.',
        color: 'blue',
    },
    {
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
        ),
        title: 'Neural Sync',
        desc: 'AI-driven interaction prediction system that anticipates user behavior and pre-renders next-frame animations seamlessly.',
        color: 'pink',
    },
    {
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
        ),
        title: 'Holographic UI',
        desc: 'Floating interface components with depth-aware rendering, glass morphism, and spatial audio feedback for total immersion.',
        color: 'violet',
    },
    {
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: 'Quantum Shield',
        desc: 'Military-grade encryption powered by quantum key distribution, ensuring unbreakable security at every layer of data flow.',
        color: 'blue',
    },
    {
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
            </svg>
        ),
        title: 'Mesh Network',
        desc: 'Decentralized topology with zero-latency node synchronization, enabling planetary-scale real-time collaboration.',
        color: 'pink',
    },
];

export default function Features() {
    return (
        <section id="features" className="relative section-padding overflow-hidden">
            {/* Background gradient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at 50% 30%, rgba(180,74,255,0.05) 0%, transparent 60%)',
                }}
            />

            <div className="section-container relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.span
                        className="label text-neon-blue mb-4 block"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        [ 02 — Features ]
                    </motion.span>

                    <h2 className="heading-lg mb-6">
                        <SplitText type="words" stagger={0.05} className="text-white">
                            Engineered for the impossible
                        </SplitText>
                    </h2>

                    <motion.p
                        className="body-md text-white/40 max-w-xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        Each component is crafted with obsessive precision, pushing the limits
                        of what's achievable in a digital experience.
                    </motion.p>
                </div>

                {/* Feature grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: i * 0.1,
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <GlassCard
                                className="p-8 h-full group cursor-pointer"
                                glowColor={feature.color}
                            >
                                {/* Icon */}
                                <div
                                    className={`
                    mb-6 w-14 h-14 rounded-2xl flex items-center justify-center
                    transition-all duration-500 group-hover:scale-110
                    ${feature.color === 'violet'
                                            ? 'bg-neon-violet/10 text-neon-violet'
                                            : feature.color === 'blue'
                                                ? 'bg-neon-blue/10 text-neon-blue'
                                                : 'bg-neon-pink/10 text-neon-pink'}
                  `}
                                >
                                    {feature.icon}
                                </div>

                                {/* Title */}
                                <h3 className="font-display font-semibold text-xl text-white mb-3 group-hover:text-gradient transition-all duration-300">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-white/40 leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                                    {feature.desc}
                                </p>

                                {/* Bottom accent */}
                                <motion.div
                                    className="mt-6 h-px w-0 group-hover:w-full transition-all duration-700"
                                    style={{
                                        background: `linear-gradient(90deg, ${feature.color === 'violet' ? '#b44aff' :
                                            feature.color === 'blue' ? '#00d4ff' : '#ff2d95'
                                            }, transparent)`,
                                    }}
                                />
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
