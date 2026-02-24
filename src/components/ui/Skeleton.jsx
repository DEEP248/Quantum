import React from 'react';
import { motion } from 'framer-motion';

export function SkeletonLine({ width = '100%', height = '16px', className = '' }) {
    return (
        <div
            className={`relative overflow-hidden rounded-lg bg-white/5 ${className}`}
            style={{ width, height }}
        >
            <motion.div
                className="absolute inset-0"
                style={{
                    background:
                        'linear-gradient(90deg, transparent 0%, rgba(180,74,255,0.08) 50%, transparent 100%)',
                }}
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
        </div>
    );
}

export function SkeletonCard({ className = '' }) {
    return (
        <div className={`glass rounded-2xl p-6 space-y-4 ${className}`}>
            <SkeletonLine width="40%" height="24px" />
            <SkeletonLine width="100%" height="14px" />
            <SkeletonLine width="80%" height="14px" />
            <SkeletonLine width="60%" height="14px" />
            <div className="flex gap-3 mt-4">
                <SkeletonLine width="80px" height="36px" className="rounded-full" />
                <SkeletonLine width="80px" height="36px" className="rounded-full" />
            </div>
        </div>
    );
}

export function SkeletonAvatar({ size = 48, className = '' }) {
    return (
        <div
            className={`relative overflow-hidden rounded-full bg-white/5 ${className}`}
            style={{ width: size, height: size }}
        >
            <motion.div
                className="absolute inset-0"
                style={{
                    background:
                        'linear-gradient(90deg, transparent 0%, rgba(180,74,255,0.1) 50%, transparent 100%)',
                }}
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
        </div>
    );
}
