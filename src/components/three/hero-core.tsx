"use client";

import React, { Component, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform float uTime;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec3 pos = position;
    float pulse = sin(pos.x * 3.0 + uTime * 1.4) * cos(pos.y * 3.0 + uTime * 1.1) * 0.04;
    pos += normal * pulse;
    vPosition = pos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform float uTime;

  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.4);
    float scan = sin(vPosition.y * 18.0 - uTime * 2.5) * 0.5 + 0.5;
    vec3 baseColor = vec3(0.02, 0.06, 0.08);
    vec3 cyan = vec3(0.0, 0.9, 0.76);
    vec3 amber = vec3(0.96, 0.65, 0.14);
    vec3 mixAccent = mix(cyan, amber, smoothstep(-0.6, 0.8, sin(uTime * 0.35 + vUv.y * 3.0)) * 0.18);
    vec3 color = baseColor + mixAccent * (fresnel * 0.95 + scan * 0.12);
    float alpha = 0.52 + fresnel * 0.42;
    gl_FragColor = vec4(color, alpha);
  }
`;

function CoreAssembly() {
  const groupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
        },
        transparent: true,
      }),
    []
  );

  const particlePositions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random golden spiral distribution
      const t = i / count;
      const angle = i * 2.39996;
      const radius = 2.1 + t * 2.4;
      const y = Math.sin(i * 1.7) * 1.9;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    const mat = coreMeshRef.current?.material;
    if (mat && "uniforms" in mat) {
      (mat as THREE.ShaderMaterial).uniforms.uTime.value = elapsed;
    }

    if (groupRef.current) {
      const targetX = state.pointer.y * 0.25;
      const targetY = state.pointer.x * 0.35 + elapsed * 0.12;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
      ring1Ref.current.rotation.x = Math.PI / 3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.22;
      ring2Ref.current.rotation.y = Math.PI / 4;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.18;
      wireRef.current.rotation.x += delta * 0.08;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
    }
  });

  useEffect(() => {
    return () => {
      shaderMaterial.dispose();
    };
  }, [shaderMaterial]);

  return (
    <group ref={groupRef}>
      {/* Custom GLSL energy core */}
      <mesh ref={coreMeshRef} material={shaderMaterial}>
        <icosahedronGeometry args={[1.18, 4]} />
      </mesh>

      {/* Outer wireframe geodesic cage */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.56, 1]} />
        <meshBasicMaterial color="#00e5c3" wireframe transparent opacity={0.28} />
      </mesh>

      {/* Orbital Ring 1 */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.15, 0.012, 16, 120]} />
        <meshBasicMaterial color="#00e5c3" transparent opacity={0.62} />
      </mesh>

      {/* Orbital Ring 2 */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.62, 0.008, 12, 120]} />
        <meshBasicMaterial color="#f5a623" transparent opacity={0.45} />
      </mesh>

      {/* Particle Telemetry Cloud */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00e5c3"
          size={0.032}
          transparent
          opacity={0.72}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function HeroFallbackSvg() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#06080b]/60">
      <svg viewBox="0 0 320 320" className="h-[260px] w-[260px] sm:h-[320px] sm:w-[320px]" aria-hidden="true">
        <circle cx="160" cy="160" r="118" fill="none" stroke="#1e2630" strokeWidth="1" />
        <circle cx="160" cy="160" r="92" fill="none" stroke="#00e5c3" strokeWidth="1" strokeDasharray="6 6" opacity="0.55" />
        <ellipse cx="160" cy="160" rx="130" ry="44" transform="rotate(-24 160 160)" fill="none" stroke="#00e5c3" strokeWidth="1.2" opacity="0.65" />
        <ellipse cx="160" cy="160" rx="115" ry="38" transform="rotate(32 160 160)" fill="none" stroke="#f5a623" strokeWidth="1" opacity="0.5" />
        <polygon points="160,92 218,126 218,194 160,228 102,194 102,126" fill="rgba(0,229,195,0.06)" stroke="#00e5c3" strokeWidth="1.5" />
        <circle cx="160" cy="160" r="18" fill="#00e5c3" opacity="0.2" />
        <circle cx="160" cy="160" r="5" fill="#00e5c3" />
      </svg>
    </div>
  );
}

const noopSubscribe = () => () => {};
let cachedWebglSupport: boolean | null = null;
function getWebGLSnapshot(): boolean {
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebglSupport = Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    cachedWebglSupport = false;
  }
  return cachedWebglSupport;
}

export function HeroCore3D() {
  const canRender = useSyncExternalStore(noopSubscribe, getWebGLSnapshot, () => false);

  if (!canRender) {
    return <HeroFallbackSvg />;
  }

  return (
    <WebGLErrorBoundary fallback={<HeroFallbackSvg />}>
      <div className="h-full w-full">
        <Canvas
          camera={{ position: [0, 0, 5.8], fov: 44 }}
          dpr={[1, 1.8]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.4} />
          <CoreAssembly />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
