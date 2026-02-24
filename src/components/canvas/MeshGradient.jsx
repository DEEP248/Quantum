import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uMouseX;
  uniform float uMouseY;
  varying vec2 vUv;
  varying vec3 vPosition;

  vec3 palette(float t) {
    vec3 a = vec3(0.5, 0.5, 0.5);
    vec3 b = vec3(0.5, 0.5, 0.5);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.71, 0.16, 0.84);
    return a + b * cos(6.28318 * (c * t + d));
  }

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float smoothNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = noise(i);
    float b = noise(i + vec2(1.0, 0.0));
    float c = noise(i + vec2(0.0, 1.0));
    float d = noise(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for(int i = 0; i < 3; i++) {
      value += amplitude * smoothNoise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 mouse = vec2(uMouseX, uMouseY) * 0.3;

    float n = fbm(uv * 3.0 + uTime * 0.15 + mouse);
    float n2 = fbm(uv * 5.0 - uTime * 0.1 + mouse * 0.5);

    vec3 col = palette(n + n2 + uTime * 0.05);
    col = mix(col, vec3(0.0, 0.83, 1.0), n2 * 0.3);
    col = mix(col, vec3(0.71, 0.29, 1.0), n * 0.4);

    // Volumetric light rays (Reduced iterations)
    vec2 center = vec2(0.5 + mouse.x * 0.2, 0.5 + mouse.y * 0.2);
    float rays = 0.0;
    for(int i = 0; i < 4; i++) {
      float fi = float(i);
      float angle = fi * 1.57 + uTime * 0.1; // Increased step to 90deg
      vec2 dir = vec2(cos(angle), sin(angle));
      float d = dot(uv - center, dir);
      rays += smoothstep(0.0, 1.0, abs(d)) * 0.05 * (1.0 - fi * 0.2);
    }
    col += rays * vec3(0.7, 0.3, 1.0);

    // Vignette
    float vignette = 1.0 - length(uv - 0.5) * 1.2;
    vignette = smoothstep(0.0, 1.0, vignette);
    col *= vignette;

    // Alpha blend (Simplified)
    float alpha = (n * 0.4 + n2 * 0.2);
    gl_FragColor = vec4(col, alpha * 0.6);
  }
`;

export default function MeshGradient({ mouseX = 0, mouseY = 0 }) {
    const materialRef = useRef();

    useFrame((state) => {
        const mx = typeof mouseX?.get === 'function' ? mouseX.get() : mouseX;
        const my = typeof mouseY?.get === 'function' ? mouseY.get() : mouseY;

        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
            materialRef.current.uniforms.uMouseX.value += (mx - materialRef.current.uniforms.uMouseX.value) * 0.02;
            materialRef.current.uniforms.uMouseY.value += (my - materialRef.current.uniforms.uMouseY.value) * 0.02;
        }
    });

    return (
        <mesh position={[0, 0, -5]} scale={[40, 25, 1]}>
            <planeGeometry args={[1, 1, 1, 1]} />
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
            />
        </mesh>
    );
}
