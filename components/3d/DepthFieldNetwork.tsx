"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * The living neural field behind the whole page.
 *
 * Node positions are static relative to their group (all visible motion is
 * group-level rotation/scale + camera drift), so the O(n²) connection pass
 * runs ONCE in useMemo instead of every frame — this is what keeps the
 * scene at 60fps with 1100 nodes.
 */

/** Deterministic PRNG — stable positions across renders, no hydration drift. */
function mulberry32(seed: number) {
    return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function NeuralField({ count = 1100, reducedMotion = false }) {
    const groupRef = useRef<THREE.Group>(null);
    const { pointer } = useThree();

    // Fibonacci-sphere node distribution — computed once.
    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const radius = 20;
        for (let i = 0; i < count; i++) {
            const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
            const theta = Math.PI * (1 + 5 ** 0.5) * (i + 0.5);
            positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = radius * Math.cos(phi);
        }
        return positions;
    }, [count]);

    // Connections — computed once, not per frame.
    const linePositions = useMemo(() => {
        const connectionDistance = 4.5;
        const distSqMax = connectionDistance * connectionDistance;
        const verts: number[] = [];
        for (let i = 0; i < count; i++) {
            for (let j = i + 1; j < count; j++) {
                const dx = particles[i * 3] - particles[j * 3];
                const dy = particles[i * 3 + 1] - particles[j * 3 + 1];
                const dz = particles[i * 3 + 2] - particles[j * 3 + 2];
                if (dx * dx + dy * dy + dz * dz < distSqMax) {
                    verts.push(
                        particles[i * 3], particles[i * 3 + 1], particles[i * 3 + 2],
                        particles[j * 3], particles[j * 3 + 1], particles[j * 3 + 2],
                    );
                }
            }
        }
        return new Float32Array(verts);
    }, [count, particles]);

    // Inner dust layer — free-floating depth particles, no connections.
    const dust = useMemo(() => {
        const n = 260;
        const rand = mulberry32(1337);
        const positions = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) {
            const r = 8 + rand() * 26;
            const theta = rand() * Math.PI * 2;
            const phi = Math.acos(2 * rand() - 1);
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        return positions;
    }, []);
    const dustRef = useRef<THREE.Points>(null);

    useFrame((state, delta) => {
        if (!groupRef.current || reducedMotion) return;
        const t = state.clock.getElapsedTime();
        const g = groupRef.current;

        // Constant slow spin + breathing
        g.rotation.y += delta * 0.12;
        const scale = 1 + 0.06 * Math.sin(t * 0.4);
        g.scale.setScalar(scale);

        // Smoothed mouse influence — lerp toward target, never snaps
        const targetX = pointer.y * 0.35;
        const targetZ = pointer.x * 0.35;
        g.rotation.x += (targetX - g.rotation.x) * Math.min(delta * 2.5, 1);
        g.rotation.z += (targetZ - g.rotation.z) * Math.min(delta * 2.5, 1);

        // Camera drift — slow figure-eight, cinematic idle
        state.camera.position.x = Math.sin(t * 0.1) * 2.2;
        state.camera.position.y = Math.sin(t * 0.13) * 1.4;
        state.camera.lookAt(0, 0, 0);

        // Scroll parallax — the field sinks slightly as you descend
        const scrollRatio =
            window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);
        g.position.y = scrollRatio * 6;

        // Counter-rotating dust for depth
        if (dustRef.current) dustRef.current.rotation.y = -t * 0.04;
    });

    return (
        <>
            <group ref={groupRef}>
                <Points positions={particles} stride={3} frustumCulled={false}>
                    <PointMaterial
                        transparent
                        color="#dbe7ff"
                        size={0.12}
                        sizeAttenuation
                        depthWrite={false}
                        opacity={0.85}
                    />
                </Points>
                <lineSegments>
                    <bufferGeometry>
                        <bufferAttribute
                            attach="attributes-position"
                            args={[linePositions, 3]}
                        />
                    </bufferGeometry>
                    <lineBasicMaterial
                        color="#4f8ef7"
                        transparent
                        opacity={0.22}
                        depthWrite={false}
                        blending={THREE.AdditiveBlending}
                    />
                </lineSegments>
            </group>
            <Points ref={dustRef} positions={dust} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#8b8df9"
                    size={0.07}
                    sizeAttenuation
                    depthWrite={false}
                    opacity={0.4}
                />
            </Points>
        </>
    );
}

export default function DepthFieldNetwork() {
    const reducedMotion = usePrefersReducedMotion();

    return (
        <div className="fixed inset-0 -z-10 bg-[#030309]" aria-hidden="true">
            <Canvas
                camera={{ position: [0, 0, 65], fov: 40 }}
                dpr={[1, 1.75]}
                gl={{ antialias: false, powerPreference: "high-performance" }}
            >
                <fog attach="fog" args={["#030309", 40, 95]} />
                <NeuralField count={1100} reducedMotion={reducedMotion} />
            </Canvas>
            {/* Vignette keeps edges quiet so content stays legible */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(3,3,9,0.8)_100%)]" />
        </div>
    );
}
