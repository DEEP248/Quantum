import React, { useRef, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function SplitText({
    children,
    className = '',
    type = 'chars', // 'chars' | 'words' | 'lines'
    delay = 0,
    stagger = 0.03,
    duration = 0.6,
    triggerOnView = true,
    animation = 'reveal', // 'reveal' | 'fade' | 'wave'
}) {
    const text = typeof children === 'string' ? children : '';

    const elements = useMemo(() => {
        if (type === 'chars') return text.split('');
        if (type === 'words') return text.split(' ');
        return [text];
    }, [text, type]);

    const variants = {
        reveal: {
            hidden: { y: '110%', rotateX: -80, opacity: 0 },
            visible: (i) => ({
                y: 0,
                rotateX: 0,
                opacity: 1,
                transition: {
                    duration,
                    delay: delay + i * stagger,
                    ease: [0.22, 1, 0.36, 1],
                },
            }),
        },
        fade: {
            hidden: { opacity: 0, filter: 'blur(8px)' },
            visible: (i) => ({
                opacity: 1,
                filter: 'blur(0px)',
                transition: {
                    duration: duration * 1.5,
                    delay: delay + i * stagger,
                    ease: 'easeOut',
                },
            }),
        },
        wave: {
            hidden: { y: 0, opacity: 1 },
            visible: (i) => ({
                y: [0, -15, 0],
                opacity: 1,
                transition: {
                    duration: 0.8,
                    delay: delay + i * stagger * 2,
                    repeat: Infinity,
                    repeatDelay: elements.length * stagger * 2 + 1,
                    ease: 'easeInOut',
                },
            }),
        },
    };

    const selectedVariant = variants[animation] || variants.reveal;

    return (
        <span
            className={`inline-flex flex-wrap overflow-hidden ${className}`}
            style={{ perspective: '600px' }}
        >
            {elements.map((el, i) => (
                <span key={i} className="inline-block overflow-hidden">
                    <motion.span
                        className="inline-block"
                        custom={i}
                        variants={selectedVariant}
                        initial="hidden"
                        whileInView={triggerOnView ? 'visible' : undefined}
                        animate={!triggerOnView ? 'visible' : undefined}
                        viewport={{ once: true, amount: 0.5 }}
                        style={{ transformOrigin: 'center bottom' }}
                    >
                        {el === ' ' ? '\u00A0' : el}
                        {type === 'words' && i < elements.length - 1 ? '\u00A0' : ''}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}
