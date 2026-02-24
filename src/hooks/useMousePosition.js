import { useEffect, useMemo } from 'react';
import { useMotionValue } from 'framer-motion';

export default function useMousePosition() {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const nX = useMotionValue(0);
    const nY = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            x.set(e.clientX);
            y.set(e.clientY);
            nX.set((e.clientX / window.innerWidth) * 2 - 1);
            nY.set(-(e.clientY / window.innerHeight) * 2 + 1);
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [x, y, nX, nY]);

    return useMemo(() => ({
        position: { x, y },
        normalized: { x: nX, y: nY }
    }), [x, y, nX, nY]);
}
