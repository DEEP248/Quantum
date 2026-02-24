import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float elevation = sin(pos.x * 3.0 + uTime) * 0.15;
    elevation += sin(pos.y * 4.0 + uTime * 0.8) * 0.1;
    elevation += sin((pos.x + pos.y) * 2.5 + uTime * 1.2) * 0.08;
    pos.z += elevation;
    vElevation = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec3 violet = vec3(0.71, 0.29, 1.0);
    vec3 blue = vec3(0.0, 0.83, 1.0);
    vec3 dark = vec3(0.02, 0.02, 0.06);

    float mixer = (vElevation + 0.2) * 2.5;
    vec3 col = mix(dark, mix(violet, blue, sin(uTime * 0.3 + vUv.x * 3.14) * 0.5 + 0.5), mixer);

    // Fresnel-like glow at edges
    float edge = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x) *
                 smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);

    gl_FragColor = vec4(col * edge, edge * 0.4);
  }
`;

export default function FloatingObject({ scrollProgress = 0 }) {
    const torusRef = useRef();
    const icosaRef = useRef();
    const materialRef1 = useRef();
    const materialRef2 = useRef();

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        const sp = typeof scrollProgress?.get === 'function' ? scrollProgress.get() : scrollProgress;

        if (torusRef.current) {
            torusRef.current.rotation.x = t * 0.3 + sp * Math.PI * 2;
            torusRef.current.rotation.y = t * 0.2;
            torusRef.current.position.y = Math.sin(t * 0.5) * 0.5;
        }

        if (icosaRef.current) {
            icosaRef.current.rotation.x = -t * 0.2 + sp * Math.PI;
            icosaRef.current.rotation.z = t * 0.15;
            icosaRef.current.position.y = Math.cos(t * 0.4) * 0.3;
        }

        if (materialRef1.current) materialRef1.current.uniforms.uTime.value = t;
        if (materialRef2.current) materialRef2.current.uniforms.uTime.value = t;
    });

    return (
        <group>
            <mesh ref={torusRef} position={[3, 0, -2]}>
                <torusKnotGeometry args={[1, 0.3, 64, 16]} />
                <shaderMaterial
                    ref={materialRef1}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                    uniforms={{ uTime: { value: 0 } }}
                    transparent
                    wireframe
                    side={THREE.DoubleSide}
                />
            </mesh>

            <mesh ref={icosaRef} position={[-4, 1, -3]}>
                <icosahedronGeometry args={[1.5, 1]} />
                <shaderMaterial
                    ref={materialRef2}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                    uniforms={{ uTime: { value: 0 } }}
                    transparent
                    wireframe
                    side={THREE.DoubleSide}
                />
            </mesh>
        </group>
    );
}
