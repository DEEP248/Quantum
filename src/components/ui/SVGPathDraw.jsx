import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

export default function SVGPathDraw({
    className = '',
    viewBox = '0 0 800 200',
    paths = [],
    strokeColor = 'url(#grad)',
    strokeWidth = 2,
    duration = 2,
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    const defaultPaths = [
        'M0,100 C100,20 200,180 300,100 C400,20 500,180 600,100 C700,20 800,100 800,100',
        'M0,150 C150,50 250,200 400,120 C550,40 650,180 800,100',
    ];

    const pathsToRender = paths.length > 0 ? paths : defaultPaths;

    return (
        <div ref={ref} className={className}>
            <svg
                viewBox={viewBox}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
            >
                <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#b44aff" />
                        <stop offset="50%" stopColor="#00d4ff" />
                        <stop offset="100%" stopColor="#ff2d95" />
                    </linearGradient>
                </defs>

                {pathsToRender.map((d, i) => (
                    <motion.path
                        key={i}
                        d={d}
                        stroke={strokeColor}
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        fill="none"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                        transition={{
                            pathLength: {
                                duration: duration,
                                delay: i * 0.3,
                                ease: [0.43, 0.13, 0.23, 0.96],
                            },
                            opacity: { duration: 0.3, delay: i * 0.3 },
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}
