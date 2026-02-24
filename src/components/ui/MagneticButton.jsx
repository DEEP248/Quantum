import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';

export default function MagneticButton({
    children,
    onClick,
    className = '',
    variant = 'primary',
    strength = 0.4,
    ...props
}) {
    const ref = useRef(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [ripples, setRipples] = useState([]);
    const setCursorVariant = useStore((s) => s.setCursorVariant);

    const handleMouseMove = useCallback((e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        setPos({ x, y });
    }, [strength]);

    const handleMouseLeave = useCallback(() => {
        setPos({ x: 0, y: 0 });
        setCursorVariant('default');
    }, [setCursorVariant]);

    const handleClick = useCallback((e) => {
        const rect = ref.current.getBoundingClientRect();
        const ripple = {
            id: Date.now(),
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
        setRipples((prev) => [...prev, ripple]);
        setTimeout(() => {
            setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
        }, 800);
        if (onClick) onClick(e);
    }, [onClick]);

    const baseStyles = {
        primary: 'bg-gradient-to-r from-neon-violet to-neon-blue text-white shadow-neon-violet',
        secondary: 'glass border border-white/10 text-white hover:border-neon-violet/50',
        ghost: 'text-white hover:text-neon-violet',
    };

    return (
        <motion.button
            ref={ref}
            className={`
        relative overflow-hidden px-8 py-4 rounded-full font-display font-semibold
        text-sm md:text-base tracking-wider uppercase
        transition-shadow duration-300 select-none
        ${baseStyles[variant] || baseStyles.primary}
        ${className}
      `}
            style={{ x: pos.x, y: pos.y }}
            animate={{ x: pos.x, y: pos.y }}
            transition={{ type: 'spring', damping: 15, stiffness: 200, mass: 0.5 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => setCursorVariant('hover')}
            onClick={handleClick}
            whileTap={{ scale: 0.95 }}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">
                {children}
            </span>

            {/* Glow effect */}
            <motion.div
                className="absolute inset-0 opacity-0 rounded-full"
                style={{
                    background: 'radial-gradient(circle at center, rgba(180,74,255,0.3) 0%, transparent 70%)',
                }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            />

            {/* Ripple effects */}
            {ripples.map((ripple) => (
                <motion.span
                    key={ripple.id}
                    className="absolute rounded-full bg-white/30 pointer-events-none"
                    style={{
                        left: ripple.x,
                        top: ripple.y,
                        translateX: '-50%',
                        translateY: '-50%',
                    }}
                    initial={{ width: 0, height: 0, opacity: 0.6 }}
                    animate={{ width: 300, height: 300, opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                />
            ))}

            {/* Shimmer */}
            <div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: 'linear-gradient(90deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 2s linear infinite',
                }}
            />
        </motion.button>
    );
}
