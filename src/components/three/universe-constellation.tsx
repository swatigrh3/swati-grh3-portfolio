"use client";

import React, { Component, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { TECH_UNIVERSE, type TechDomain } from "@/data/universe";

const ACCENT_HEX: Record<TechDomain["accent"], string> = {
  cyan: "#00e5c3",
  amber: "#f5a623",
  coral: "#ff4d5a",
};

function computeNodePos(domain: TechDomain, idx: number, total: number): [number, number, number] {
  const phi = Math.acos(1 - (2 * (idx + 0.5)) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
  const r = 3.1 + (idx % 3) * 0.65;
  return [
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi) * 0.72,
    r * Math.sin(phi) * Math.sin(theta),
  ];
}

function ConstellationScene({
  activeCluster,
  onSelect,
}: {
  activeCluster: string;
  onSelect: (slug: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const nodes = useMemo(() => {
    return TECH_UNIVERSE.map((d, i) => ({
      domain: d,
      pos: computeNodePos(d, i, TECH_UNIVERSE.length),
      color: ACCENT_HEX[d.accent],
    }));
  }, []);

  const lineGeometry = useMemo(() => {
    const posMap = new Map(nodes.map((n) => [n.domain.slug, n.pos]));
    const verts: number[] = [];
    for (const n of nodes) {
      for (const rel of n.domain.relatedSlugs.slice(0, 2)) {
        const target = posMap.get(rel);
        if (target) {
          verts.push(...n.pos, ...target);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, [nodes]);

  useFrame((_, delta) => {
    if (groupRef.current && !hoveredSlug) {
      groupRef.current.rotation.y += delta * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Anchor */}
      <mesh>
        <octahedronGeometry args={[0.35, 0]} />
        <meshBasicMaterial color="#00e5c3" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Relation Lines */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#2c3a4a" transparent opacity={0.55} />
      </lineSegments>

      {/* 28 Domain Nodes */}
      {nodes.map(({ domain, pos, color }) => {
        const isMatch = activeCluster === "ALL" || domain.cluster === activeCluster;
        const isHovered = hoveredSlug === domain.slug;
        return (
          <group key={domain.slug} position={pos}>
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredSlug(domain.slug);
              }}
              onPointerOut={() => setHoveredSlug(null)}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(domain.slug);
              }}
            >
              <sphereGeometry args={[isHovered ? 0.2 : 0.125, 16, 16]} />
              <meshBasicMaterial
                color={isMatch ? color : "#3a4552"}
                transparent
                opacity={isMatch ? (isHovered ? 1 : 0.85) : 0.25}
              />
            </mesh>
            {(isHovered || (activeCluster !== "ALL" && isMatch)) && (
              <Html
                center
                distanceFactor={10}
                style={{ pointerEvents: "none" }}
              >
                <div className="whitespace-nowrap border border-os-border bg-[#070a0f]/95 px-2 py-0.5 font-mono text-[10px] text-os-text shadow-lg">
                  <span className="mr-1.5 text-os-cyan">{domain.code}</span>
                  {domain.shortTitle}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

class ConstellationErrorBoundary extends Component<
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

const noopSubscribe = () => () => {};
let cachedConstellationWebgl: boolean | null = null;
function getConstellationWebGL(): boolean {
  if (cachedConstellationWebgl !== null) return cachedConstellationWebgl;
  try {
    const c = document.createElement("canvas");
    cachedConstellationWebgl = Boolean(
      c.getContext("webgl") || c.getContext("experimental-webgl")
    );
  } catch {
    cachedConstellationWebgl = false;
  }
  return cachedConstellationWebgl;
}

export function UniverseConstellation3D({
  activeCluster,
}: {
  activeCluster: string;
}) {
  const router = useRouter();
  const canRender = useSyncExternalStore(noopSubscribe, getConstellationWebGL, () => false);

  const fallback = (
    <div className="flex h-full flex-col items-center justify-center gap-2 bg-[#070a0e] p-6 text-center font-mono text-xs text-os-text-muted">
      <div>3D WebGL unavailable on this device — use the interactive 28-domain matrix below.</div>
    </div>
  );

  if (!canRender) return fallback;

  return (
    <ConstellationErrorBoundary fallback={fallback}>
      <div className="relative h-full w-full">
        <Canvas camera={{ position: [0, 0.8, 8.8], fov: 46 }} dpr={[1, 1.5]}>
          <ConstellationScene
            activeCluster={activeCluster}
            onSelect={(slug) => router.push(`/universe/${slug}`)}
          />
          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minDistance={5}
            maxDistance={13}
            autoRotate={false}
          />
        </Canvas>
        <div className="pointer-events-none absolute bottom-3 left-3 border border-os-border bg-[#06080b]/85 px-2.5 py-1 font-mono text-[10px] text-os-text-muted">
          DRAG TO ORBIT · SCROLL TO ZOOM · CLICK NODE TO INSPECT
        </div>
      </div>
    </ConstellationErrorBoundary>
  );
}
