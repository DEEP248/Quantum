import React, { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import useStore from '../../store/useStore';

export default function GlassCard({
    children,
    className = '',
    glowColor = 'violet',
    ...props
}) {
    const ref = useRef(null);
    const setCursorVariant = useStore((s) => s.setCursorVariant);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
        damping: 20,
        stiffness: 200,
    });
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
        damping: 20,
        stiffness: 200,
    });

    const glowX = useTransform(mouseX, [-0.5, 0.5], ['20%', '80%']);
    const glowY = useTransform(mouseY, [-0.5, 0.5], ['20%', '80%']);

    const handleMouseMove = useCallback((e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    }, [mouseX, mouseY]);

    const handleMouseLeave = useCallback(() => {
        mouseX.set(0);
        mouseY.set(0);
        setCursorVariant('default');
    }, [mouseX, mouseY, setCursorVariant]);

    const glowColors = {
        violet: 'rgba(180, 74, 255, 0.15)',
        blue: 'rgba(0, 212, 255, 0.15)',
        pink: 'rgba(255, 45, 149, 0.15)',
    };

    return (
        <motion.div
            ref={ref}
            className={`
        relative rounded-2xl overflow-hidden
        glass neon-border
        ${className}
      `}
            style={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
                transformStyle: 'preserve-3d',
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => setCursorVariant('hover')}
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
            {...props}
        >
            {/* Moving glow spot */}
            <motion.div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100"
                style={{
                    background: useTransform(
                        [glowX, glowY],
                        ([x, y]) =>
                            `radial-gradient(circle at ${x} ${y}, ${glowColors[glowColor]}, transparent 60%)`
                    ),
                    opacity: useTransform(mouseX, [-0.5, 0, 0.5], [0.8, 0.3, 0.8]),
                }}
            />

            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}
