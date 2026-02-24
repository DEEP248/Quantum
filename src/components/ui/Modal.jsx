import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../../store/useStore';

export default function Modal() {
    const isOpen = useStore((s) => s.modalOpen);
    const content = useStore((s) => s.modalContent);
    const closeModal = useStore((s) => s.closeModal);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                    />

                    {/* Modal */}
                    <motion.div
                        className="fixed inset-0 z-[9999] flex items-center justify-center p-6 pointer-events-none"
                    >
                        <motion.div
                            className="relative w-full max-w-2xl pointer-events-auto glass-strong rounded-3xl overflow-hidden"
                            initial={{ opacity: 0, scale: 0.8, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{
                                type: 'spring',
                                damping: 22,
                                stiffness: 260,
                                mass: 0.8,
                            }}
                        >
                            {/* Glow border */}
                            <div className="absolute inset-0 rounded-3xl neon-border pointer-events-none" />

                            {/* Close button */}
                            <motion.button
                                className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-white/60 hover:text-white z-20"
                                onClick={closeModal}
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                ✕
                            </motion.button>

                            {/* Content */}
                            <div className="p-8 md:p-10">
                                {content || (
                                    <div className="text-center">
                                        <motion.div
                                            className="text-6xl mb-6"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: 'spring', delay: 0.2, damping: 15 }}
                                        >
                                            ✨
                                        </motion.div>
                                        <h3 className="heading-md text-gradient mb-4">
                                            Quantum Discovered
                                        </h3>
                                        <p className="body-md text-white/60 max-w-md mx-auto">
                                            You've unlocked a gateway to the quantum realm.
                                            Every interaction here is designed to feel alive and responsive.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
