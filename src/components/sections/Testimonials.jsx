import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import SplitText from '../ui/SplitText';

const testimonials = [
    {
        quote: 'Quantum Horizon redefined what I thought was possible on the web. The animations are liquid smooth and the attention to detail is extraordinary.',
        name: 'Elena Voss',
        role: 'Creative Director, Nebula Labs',
        avatar: 'EV',
        color: '#b44aff',
    },
    {
        quote: 'Never experienced anything like this. The WebGL effects running at 60fps while maintaining accessibility is a true engineering marvel.',
        name: 'Marcus Chen',
        role: 'Lead Engineer, Prism Corp',
        avatar: 'MC',
        color: '#00d4ff',
    },
    {
        quote: 'This sets a new gold standard for immersive web experiences. Every scroll, every hover — pure digital poetry in motion.',
        name: 'Aria Nakamura',
        role: 'UX Architect, SynthWave',
        avatar: 'AN',
        color: '#ff2d95',
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="relative section-padding overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at 80% 50%, rgba(0,212,255,0.04) 0%, transparent 60%)',
                }}
            />

            <div className="section-container relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        className="label text-neon-blue mb-4 block"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        [ 05 — Voices ]
                    </motion.span>
                    <h2 className="heading-lg">
                        <SplitText type="words" stagger={0.05} className="text-white">
                            What pioneers are saying
                        </SplitText>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <GlassCard className="p-8 h-full flex flex-col" glowColor={i === 0 ? 'violet' : i === 1 ? 'blue' : 'pink'}>
                                {/* Stars */}
                                <div className="flex gap-1 mb-6">
                                    {[...Array(5)].map((_, j) => (
                                        <motion.svg
                                            key={j}
                                            className="w-4 h-4 text-neon-violet"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.15 + j * 0.05 + 0.3, type: 'spring', damping: 12 }}
                                        >
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </motion.svg>
                                    ))}
                                </div>

                                {/* Quote */}
                                <p className="body-md text-white/60 flex-1 mb-6 italic">
                                    "{t.quote}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-display font-bold text-white"
                                        style={{
                                            background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                                            boxShadow: `0 0 15px ${t.color}40`,
                                        }}
                                    >
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <p className="font-display font-semibold text-white text-sm">{t.name}</p>
                                        <p className="text-xs text-white/30">{t.role}</p>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
