import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useStore from '../../store/useStore';

export default function CustomCursor() {
    const cursorVariant = useStore((s) => s.cursorVariant);
    const cursorText = useStore((s) => s.cursorText);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const cursorSize = useMotionValue(20);

    const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
    const x = useSpring(cursorX, springConfig);
    const y = useSpring(cursorY, springConfig);
    const size = useSpring(cursorSize, { damping: 20, stiffness: 300 });

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMove = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            if (!isVisible) setIsVisible(true);
        };

        const handleLeave = () => setIsVisible(false);
        const handleEnter = () => setIsVisible(true);

        window.addEventListener('mousemove', handleMove, { passive: true });
        document.addEventListener('mouseleave', handleLeave);
        document.addEventListener('mouseenter', handleEnter);

        return () => {
            window.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseleave', handleLeave);
            document.removeEventListener('mouseenter', handleEnter);
        };
    }, [cursorX, cursorY, isVisible]);

    useEffect(() => {
        switch (cursorVariant) {
            case 'hover':
                cursorSize.set(60);
                break;
            case 'click':
                cursorSize.set(12);
                break;
            case 'text':
                cursorSize.set(80);
                break;
            default:
                cursorSize.set(20);
        }
    }, [cursorVariant, cursorSize]);

    return (
        <>
            {/* Main cursor dot */}
            <motion.div
                className="custom-cursor fixed top-0 left-0 pointer-events-none z-[10000] mix-blend-difference"
                style={{
                    x,
                    y,
                    width: size,
                    height: size,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{ opacity: isVisible ? 1 : 0 }}
                transition={{ duration: 0.15 }}
            >
                <motion.div
                    className="w-full h-full rounded-full"
                    style={{
                        background: cursorVariant === 'hover'
                            ? 'radial-gradient(circle, rgba(180,74,255,0.4) 0%, transparent 70%)'
                            : cursorVariant === 'text'
                                ? 'radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)'
                                : 'rgba(255,255,255,0.9)',
                        border: cursorVariant === 'hover' || cursorVariant === 'text'
                            ? '1px solid rgba(180,74,255,0.5)'
                            : 'none',
                    }}
                    layout
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                />
                {cursorText && (
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-mono text-white whitespace-nowrap">
                        {cursorText}
                    </span>
                )}
            </motion.div>

            {/* Trailing ring */}
            <motion.div
                className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999]"
                style={{
                    x: useSpring(cursorX, { damping: 30, stiffness: 200, mass: 0.8 }),
                    y: useSpring(cursorY, { damping: 30, stiffness: 200, mass: 0.8 }),
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    width: cursorVariant === 'hover' ? 80 : 40,
                    height: cursorVariant === 'hover' ? 80 : 40,
                    opacity: isVisible ? 0.5 : 0,
                }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
                <div
                    className="w-full h-full rounded-full border border-white/20"
                    style={{
                        borderColor: cursorVariant === 'hover'
                            ? 'rgba(180, 74, 255, 0.4)'
                            : 'rgba(255, 255, 255, 0.15)',
                    }}
                />
            </motion.div>
        </>
    );
}
