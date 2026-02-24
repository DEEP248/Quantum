import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import SplitText from '../ui/SplitText';
import SVGPathDraw from '../ui/SVGPathDraw';
import { gsap, ScrollTrigger } from '../../utils/animations';

export default function About() {
    const sectionRef = useRef(null);
    const pinRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Pin the section for cinematic effect
            ScrollTrigger.create({
                trigger: pinRef.current,
                start: 'top top',
                end: '+=150%',
                pin: true,
                pinSpacing: true,
                anticipatePin: 1,
            });

            // Parallax elements
            gsap.to('.about-parallax-1', {
                y: -80,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                },
            });

            gsap.to('.about-parallax-2', {
                y: -120,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.5,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const features = [
        {
            icon: '◆',
            title: 'Quantum Computing',
            desc: 'Harness the power of quantum bits to solve impossibly complex problems at the speed of light.',
        },
        {
            icon: '◇',
            title: 'Neural Networks',
            desc: 'Self-evolving AI architectures that adapt and learn from every interaction in real-time.',
        },
        {
            icon: '○',
            title: 'Dimensional Shift',
            desc: 'Break through the barriers of conventional reality into new dimensions of digital space.',
        },
    ];

    return (
        <section id="about" ref={sectionRef} className="relative">
            <div ref={pinRef} className="min-h-screen flex items-center">
                <div className="section-container py-20">
                    {/* Grid layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        {/* Left - Content */}
                        <div className="about-parallax-1">
                            <motion.span
                                className="label text-neon-violet mb-4 block"
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6 }}
                            >
                                [ 01 — About ]
                            </motion.span>

                            <h2 className="heading-lg mb-6">
                                <SplitText type="words" stagger={0.05} className="text-white">
                                    Redefining the boundaries of digital reality
                                </SplitText>
                            </h2>

                            <motion.p
                                className="body-md text-white/50 mb-10"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                            >
                                At Quantum Horizon, we don't just push boundaries — we dissolve them.
                                Our cutting-edge technology operates at the intersection of art and science,
                                creating experiences that transcend the ordinary and enter the realm of the extraordinary.
                            </motion.p>

                            {/* SVG path decoration */}
                            <SVGPathDraw className="w-full max-w-md mb-10 opacity-30" />

                            {/* Feature list */}
                            <div className="space-y-6">
                                {features.map((feature, i) => (
                                    <motion.div
                                        key={i}
                                        className="flex items-start gap-4 group"
                                        initial={{ opacity: 0, x: -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                                    >
                                        <span className="text-neon-violet text-2xl mt-1 group-hover:text-neon-blue transition-colors duration-300">
                                            {feature.icon}
                                        </span>
                                        <div>
                                            <h4 className="font-display font-semibold text-white mb-1 group-hover:text-gradient transition-all duration-300">
                                                {feature.title}
                                            </h4>
                                            <p className="text-sm text-white/40 leading-relaxed">{feature.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Visual */}
                        <div className="about-parallax-2 relative">
                            <motion.div
                                className="relative aspect-square max-w-lg mx-auto"
                                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {/* Orbiting rings */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                        className="w-full h-full rounded-full border border-neon-violet/20"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                                    />
                                </div>
                                <div className="absolute inset-8 flex items-center justify-center">
                                    <motion.div
                                        className="w-full h-full rounded-full border border-neon-blue/20"
                                        animate={{ rotate: -360 }}
                                        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                                    />
                                </div>
                                <div className="absolute inset-16 flex items-center justify-center">
                                    <motion.div
                                        className="w-full h-full rounded-full border border-neon-pink/20"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                                    />
                                </div>

                                {/* Center glow */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                        className="w-32 h-32 rounded-full"
                                        style={{
                                            background: 'radial-gradient(circle, rgba(180,74,255,0.4) 0%, rgba(0,212,255,0.2) 50%, transparent 70%)',
                                        }}
                                        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                    />
                                </div>

                                {/* Floating dots */}
                                {[...Array(8)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute w-2 h-2 rounded-full"
                                        style={{
                                            background: i % 2 === 0 ? '#b44aff' : '#00d4ff',
                                            top: `${20 + Math.sin(i * 0.8) * 30 + 20}%`,
                                            left: `${20 + Math.cos(i * 0.8) * 30 + 20}%`,
                                            boxShadow: `0 0 10px ${i % 2 === 0 ? 'rgba(180,74,255,0.5)' : 'rgba(0,212,255,0.5)'}`,
                                        }}
                                        animate={{
                                            y: [0, -15 - i * 3, 0],
                                            x: [0, 8 + i * 2, 0],
                                            scale: [1, 1.3, 1],
                                        }}
                                        transition={{
                                            duration: 3 + i * 0.5,
                                            repeat: Infinity,
                                            ease: 'easeInOut',
                                            delay: i * 0.2,
                                        }}
                                    />
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
