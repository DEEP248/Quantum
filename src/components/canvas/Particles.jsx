import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  attribute float aSize;
  attribute float aRandom;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uMouseX;
  uniform float uMouseY;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    float wave = sin(pos.x * 0.3 + uTime * 0.5) * cos(pos.z * 0.3 + uTime * 0.3);
    pos.y += wave * 2.0 * aRandom;
    pos.x += sin(uTime * 0.2 + aRandom * 6.28) * aRandom * 0.5;
    pos.z += cos(uTime * 0.15 + aRandom * 6.28) * aRandom * 0.5;

    // Mouse influence
    float mouseInfluence = smoothstep(8.0, 0.0, length(pos.xz - vec2(uMouseX * 10.0, uMouseY * 10.0)));
    pos.y += mouseInfluence * 3.0;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aSize * (200.0 / -mvPos.z);

    vColor = aColor;
    vAlpha = smoothstep(0.0, 0.3, aRandom) * 0.8;
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if(d > 0.5) discard;
    gl_FragColor = vec4(vColor, vAlpha * (1.0 - d * 2.0));
  }
`;

export default function Particles({ count = 6000, mouseX = 0, mouseY = 0 }) {
    const meshRef = useRef();
    const materialRef = useRef();

    const { positions, sizes, randoms, colors } = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        const randoms = new Float32Array(count);
        const colors = new Float32Array(count * 3);

        const violet = new THREE.Color('#b44aff');
        const blue = new THREE.Color('#00d4ff');
        const pink = new THREE.Color('#ff2d95');
        const white = new THREE.Color('#ffffff');

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            const radius = Math.random() * 25 + 5;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = (Math.random() - 0.5) * 20;
            positions[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

            sizes[i] = Math.random() * 3 + 0.5;
            randoms[i] = Math.random();

            const colorChoice = Math.random();
            const color = colorChoice < 0.3 ? violet :
                colorChoice < 0.55 ? blue :
                    colorChoice < 0.7 ? pink : white;

            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
        }

        return { positions, sizes, randoms, colors };
    }, [count]);

    useFrame((state) => {
        const mx = typeof mouseX?.get === 'function' ? mouseX.get() : mouseX;
        const my = typeof mouseY?.get === 'function' ? mouseY.get() : mouseY;

        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
            materialRef.current.uniforms.uMouseX.value += (mx - materialRef.current.uniforms.uMouseX.value) * 0.05;
            materialRef.current.uniforms.uMouseY.value += (my - materialRef.current.uniforms.uMouseY.value) * 0.05;
        }
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
        }
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-aSize" count={count} array={sizes} itemSize={1} />
                <bufferAttribute attach="attributes-aRandom" count={count} array={randoms} itemSize={1} />
                <bufferAttribute attach="attributes-aColor" count={count} array={colors} itemSize={3} />
            </bufferGeometry>
            <shaderMaterial
                ref={materialRef}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={{
                    uTime: { value: 0 },
                    uMouseX: { value: 0 },
                    uMouseY: { value: 0 },
                }}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}
