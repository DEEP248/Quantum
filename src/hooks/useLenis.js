import { useEffect, useRef, useMemo } from 'react';
import Lenis from '@studio-freight/lenis';
import { useMotionValue } from 'framer-motion';
import useStore from '../store/useStore';

export default function useLenis() {
    const lenisRef = useRef(null);
    const scrollProgress = useMotionValue(0);
    const setStoreScrollProgress = useStore((s) => s.setScrollProgress);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        lenisRef.current = lenis;

        lenis.on('scroll', ({ progress }) => {
            scrollProgress.set(progress);
            setStoreScrollProgress(progress);
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, [scrollProgress, setStoreScrollProgress]);

    return useMemo(() => ({ lenis: lenisRef, scrollProgress }), [scrollProgress]);
}
