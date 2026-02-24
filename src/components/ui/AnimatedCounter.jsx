import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AnimatedCounter({
    value = 0,
    suffix = '',
    prefix = '',
    duration = 2,
    className = '',
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const end = parseInt(value);
        if (start === end) return;

        const startTime = performance.now();
        const durationMs = duration * 1000;

        function easeOutQuart(t) {
            return 1 - Math.pow(1 - t, 4);
        }

        function animate(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const easedProgress = easeOutQuart(progress);
            const current = Math.floor(easedProgress * end);
            setCount(current);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }

        requestAnimationFrame(animate);
    }, [isInView, value, duration]);

    return (
        <motion.span
            ref={ref}
            className={`font-display font-extrabold tabular-nums ${className}`}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            {prefix}
            {count.toLocaleString()}
            {suffix}
        </motion.span>
    );
}
