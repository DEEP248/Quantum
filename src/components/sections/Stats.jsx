import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '../ui/AnimatedCounter';
import SplitText from '../ui/SplitText';
import SVGPathDraw from '../ui/SVGPathDraw';

const stats = [
    { value: 99, suffix: '.9%', label: 'Quantum Uptime', desc: 'Zero-downtime infrastructure' },
    { value: 4, suffix: 'K+', label: 'Render FPS', desc: 'Cinematic frame rates' },
    { value: 50, suffix: 'ms', label: 'Response Time', desc: 'Near-instant feedback' },
    { value: 12, suffix: 'M+', label: 'Data Points', desc: 'Real-time processing' },
];

export default function Stats() {
    return (
        <section id="stats" className="relative section-padding overflow-hidden">
            {/* Background accents */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(180,74,255,0.05) 0%, transparent 60%)',
                    }}
                />
            </div>

            <div className="section-container relative z-10">
                {/* Section header */}
                <div className="text-center mb-20">
                    <motion.span
                        className="label text-neon-violet mb-4 block"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        [ 04 — Performance ]
                    </motion.span>
                    <h2 className="heading-lg mb-4">
                        <SplitText type="words" stagger={0.05} className="text-white">
                            Numbers that defy physics
                        </SplitText>
                    </h2>
                </div>

                {/* SVG decoration */}
                <SVGPathDraw
                    className="max-w-3xl mx-auto mb-16 opacity-20"
                    paths={[
                        'M0,50 Q200,0 400,50 T800,50',
                        'M0,100 Q200,150 400,100 T800,100',
                    ]}
                />

                {/* Stats grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            className="text-center group"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="relative inline-block">
                                {/* Glow behind number */}
                                <div
                                    className="absolute inset-0 blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700"
                                    style={{
                                        background: i % 2 === 0
                                            ? 'rgba(180, 74, 255, 0.3)'
                                            : 'rgba(0, 212, 255, 0.3)',
                                    }}
                                />
                                <AnimatedCounter
                                    value={stat.value}
                                    suffix={stat.suffix}
                                    className="text-5xl md:text-6xl lg:text-7xl text-gradient block"
                                />
                            </div>

                            <h4 className="font-display font-semibold text-white mt-4 mb-1">
                                {stat.label}
                            </h4>
                            <p className="text-sm text-white/30">{stat.desc}</p>

                            {/* Bottom gradient line */}
                            <motion.div
                                className="mx-auto mt-4 h-px w-0 group-hover:w-16 transition-all duration-500"
                                style={{
                                    background: i % 2 === 0
                                        ? 'linear-gradient(90deg, transparent, #b44aff, transparent)'
                                        : 'linear-gradient(90deg, transparent, #00d4ff, transparent)',
                                }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
