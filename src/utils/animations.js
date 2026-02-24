import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const staggerReveal = (elements, trigger, options = {}) => {
    return gsap.fromTo(
        elements,
        {
            y: 80,
            opacity: 0,
            rotateX: -15,
        },
        {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: options.duration || 1,
            stagger: options.stagger || 0.08,
            ease: options.ease || 'power3.out',
            scrollTrigger: {
                trigger,
                start: options.start || 'top 85%',
                end: options.end || 'bottom 20%',
                toggleActions: 'play none none reverse',
                ...options.scrollTrigger,
            },
        }
    );
};

export const parallaxY = (element, trigger, distance = -100, options = {}) => {
    return gsap.to(element, {
        y: distance,
        ease: 'none',
        scrollTrigger: {
            trigger,
            start: 'top bottom',
            end: 'bottom top',
            scrub: options.scrub || 1,
            ...options.scrollTrigger,
        },
    });
};

export const scaleOnScroll = (element, trigger, options = {}) => {
    return gsap.fromTo(
        element,
        { scale: options.from || 0.8, opacity: 0 },
        {
            scale: options.to || 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger,
                start: 'top 80%',
                end: 'center center',
                scrub: 1,
                ...options.scrollTrigger,
            },
        }
    );
};

export const horizontalScroll = (container, sections, options = {}) => {
    const totalWidth = sections.scrollWidth - window.innerWidth;
    return gsap.to(sections, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: () => `+=${totalWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            ...options.scrollTrigger,
        },
    });
};

export const splitTextReveal = (chars, trigger, options = {}) => {
    return gsap.fromTo(
        chars,
        {
            y: 120,
            rotateX: -90,
            opacity: 0,
        },
        {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: options.duration || 0.8,
            stagger: options.stagger || 0.03,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
                ...options.scrollTrigger,
            },
        }
    );
};

export const drawSVGPath = (path, trigger, options = {}) => {
    const length = path.getTotalLength();
    gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
    });

    return gsap.to(path, {
        strokeDashoffset: 0,
        duration: options.duration || 2,
        ease: options.ease || 'power2.inOut',
        scrollTrigger: {
            trigger,
            start: 'top 75%',
            end: 'bottom 25%',
            scrub: options.scrub !== undefined ? options.scrub : 1,
            ...options.scrollTrigger,
        },
    });
};

export const pinSection = (trigger, options = {}) => {
    return ScrollTrigger.create({
        trigger,
        start: 'top top',
        end: options.end || '+=200%',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        ...options,
    });
};

export const cleanupScrollTriggers = () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    ScrollTrigger.clearScrollMemory();
};

export { gsap, ScrollTrigger };
