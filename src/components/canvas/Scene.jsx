import React, { Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import Particles from './Particles';
import MeshGradient from './MeshGradient';
import FloatingObject from './FloatingObject';

export default function Scene({ mouseX, mouseY, scrollProgress = 0, className = '' }) {
    return (
        <div className={`absolute inset-0 ${className}`} style={{ zIndex: 0 }}>
            <Canvas
                camera={{ position: [0, 0, 15], fov: 60, near: 0.1, far: 100 }}
                dpr={[1, Math.min(window.devicePixelRatio, 1.5)]}
                gl={{
                    antialias: false, // Reduced AA for performance
                    alpha: true,
                    powerPreference: 'high-performance',
                    stencil: false,
                    depth: true,
                }}
                style={{ background: 'transparent' }}
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={0.15} />
                    <PointLightWithMotionValue
                        mouseX={mouseX}
                        mouseY={mouseY}
                        intensity={1.5}
                        color="#b44aff"
                        distance={30}
                        decay={2}
                        multiplierX={10}
                        multiplierY={10}
                        z={10}
                    />
                    <PointLightWithMotionValue
                        mouseX={mouseX}
                        mouseY={mouseY}
                        intensity={0.8}
                        color="#00d4ff"
                        distance={25}
                        decay={2}
                        multiplierX={-8}
                        multiplierY={-8}
                        z={8}
                    />
                    <MeshGradient mouseX={mouseX} mouseY={mouseY} />
                    <Particles count={2500} mouseX={mouseX} mouseY={mouseY} />
                    <FloatingObject scrollProgress={scrollProgress} />
                    <Preload all />
                </Suspense>
            </Canvas>
        </div>
    );
}

// Helper component to handle MotionValue for pointLight position
function PointLightWithMotionValue({ mouseX, mouseY, multiplierX, multiplierY, z, ...props }) {
    const lightRef = React.useRef();

    useFrame(() => {
        const mx = typeof mouseX?.get === 'function' ? mouseX.get() : mouseX;
        const my = typeof mouseY?.get === 'function' ? mouseY.get() : mouseY;
        if (lightRef.current) {
            lightRef.current.position.x = mx * multiplierX;
            lightRef.current.position.y = my * multiplierY;
            lightRef.current.position.z = z;
        }
    });

    return <pointLight ref={lightRef} {...props} />;
}
