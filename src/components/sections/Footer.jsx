import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '../ui/MagneticButton';
import SplitText from '../ui/SplitText';

export default function Footer() {
    const links = [
        {
            title: 'Product',
            items: ['Features', 'Showcase', 'Roadmap', 'Changelog'],
        },
        {
            title: 'Company',
            items: ['About', 'Careers', 'Press', 'Contact'],
        },
        {
            title: 'Resources',
            items: ['Documentation', 'API Reference', 'Community', 'Blog'],
        },
    ];

    return (
        <footer id="footer" className="relative overflow-hidden">
            {/* CTA Band */}
            <div className="section-container section-padding">
                <motion.div
                    className="relative rounded-3xl overflow-hidden glass-strong p-12 md:p-20 text-center"
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Glow background */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div
                            className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
                            style={{
                                background: 'radial-gradient(circle, rgba(180,74,255,0.15) 0%, transparent 60%)',
                            }}
                        />
                    </div>

                    <div className="relative z-10">
                        <h2 className="heading-lg mb-6">
                            <SplitText type="words" stagger={0.06} className="text-white">
                                Ready to cross the horizon?
                            </SplitText>
                        </h2>
                        <motion.p
                            className="body-md text-white/40 max-w-lg mx-auto mb-10"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            Step into a new dimension of digital experience.
                            The quantum realm awaits your arrival.
                        </motion.p>
                        <MagneticButton
                            variant="primary"
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        >
                            Begin Your Journey
                        </MagneticButton>
                    </div>
                </motion.div>
            </div>

            {/* Footer links */}
            <div className="section-container pb-12">
                <div className="border-t border-white/5 pt-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        {/* Brand */}
                        <div className="col-span-2 md:col-span-1 mb-4 md:mb-0">
                            <motion.div
                                className="font-display font-extrabold text-xl text-gradient mb-3"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                            >
                                QUANTUM
                            </motion.div>
                            <p className="text-sm text-white/30 max-w-xs">
                                Pushing the boundaries of what's possible in digital experiences.
                            </p>
                        </div>

                        {/* Link columns */}
                        {links.map((group, i) => (
                            <div key={i}>
                                <h4 className="font-display font-semibold text-white text-sm mb-4">{group.title}</h4>
                                <ul className="space-y-2">
                                    {group.items.map((item, j) => (
                                        <li key={j}>
                                            <motion.a
                                                href="#"
                                                className="text-sm text-white/30 hover:text-neon-violet transition-colors duration-300 inline-block"
                                                whileHover={{ x: 4 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                {item}
                                            </motion.a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Bottom bar */}
                    <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-white/20 font-mono">
                            © 2026 QUANTUM HORIZON. All rights reserved.
                        </p>
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-white/20 font-mono flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                                All systems operational
                            </span>
                            <kbd className="text-xs text-white/20 font-mono bg-white/5 px-2 py-1 rounded">
                                ⌘K
                            </kbd>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
