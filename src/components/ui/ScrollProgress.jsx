import React from 'react';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';

export default function ScrollProgress() {
    const scrollProgress = useStore((s) => s.scrollProgress);

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 z-[9997] h-[2px]"
            style={{ transformOrigin: '0%' }}
        >
            <motion.div
                className="h-full"
                style={{
                    scaleX: scrollProgress,
                    transformOrigin: '0%',
                    background: 'linear-gradient(90deg, #b44aff 0%, #00d4ff 50%, #ff2d95 100%)',
                    boxShadow: '0 0 10px rgba(180, 74, 255, 0.5), 0 0 30px rgba(0, 212, 255, 0.3)',
                }}
                transition={{ duration: 0 }}
            />
        </motion.div>
    );
}
