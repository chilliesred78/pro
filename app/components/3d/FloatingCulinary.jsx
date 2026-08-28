
"use client";

import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useRef, useState, useEffect, Suspense } from 'react';
import * as THREE from 'three';

function GoldenShape() {
    const meshRef = useRef(null);
    const groupRef = useRef(null);

    useFrame((state) => {
        if (!meshRef.current || !groupRef.current) return;

        // Subtle rotation
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
        groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.05;

        // Gentle floating
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    });

    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.15}>
            <group ref={groupRef}>
                {/* Abstract chalice shape */}
                <mesh ref={meshRef} position={[0, 0.3, 0]}>
                    <cylinderGeometry args={[0.4, 0.15, 0.6, 32, 1, true]} />
                    <meshPhysicalMaterial
                        color="#D4AF37"
                        metalness={0.9}
                        roughness={0.1}
                        transmission={0.6}
                        thickness={0.5}
                        transparent
                        opacity={0.8}
                        envMapIntensity={1}
                    />
                </mesh>

                {/* Stem */}
                <mesh position={[0, -0.15, 0]}>
                    <cylinderGeometry args={[0.03, 0.03, 0.5, 16]} />
                    <meshPhysicalMaterial
                        color="#D4AF37"
                        metalness={0.95}
                        roughness={0.05}
                    />
                </mesh>

                {/* Base */}
                <mesh position={[0, -0.4, 0]} rotation={[0, 0, 0]}>
                    <cylinderGeometry args={[0.25, 0.3, 0.08, 32]} />
                    <meshPhysicalMaterial
                        color="#D4AF37"
                        metalness={0.95}
                        roughness={0.08}
                    />
                </mesh>

                {/* Decorative ring */}
                <mesh position={[0, 0.05, 0]}>
                    <torusGeometry args={[0.15, 0.015, 16, 32]} />
                    <meshPhysicalMaterial
                        color="#E6C158"
                        metalness={1}
                        roughness={0.02}
                    />
                </mesh>
            </group>
        </Float>
    );
}

function Scene() {
    return (
        <>
            <ambientLight intensity={0.3} color="#fff5e6" />
            <spotLight
                position={[5, 5, 5]}
                angle={0.4}
                penumbra={0.5}
                intensity={1.5}
                color="#D4AF37"
                castShadow
            />
            <pointLight position={[-3, 2, -3]} intensity={0.4} color="#E6C158" />
            <pointLight position={[0, -2, 2]} intensity={0.2} color="#ffffff" />
            <GoldenShape />
        </>
    );
}

export function FloatingCulinary() {
    const [mounted, setMounted] = useState(false);
    const [isLowPerformance, setIsLowPerformance] = useState(false);

    useEffect(() => {
        setMounted(true);

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;

        if (prefersReducedMotion || isMobile || isLowEnd) {
            setIsLowPerformance(true);
        }
    }, []);

    if (!mounted || isLowPerformance) {
        return null;
    }

    return (
        <div className="absolute inset-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 3], fov: 45 }}
                dpr={[1, 1.5]}
                gl={{
                    antialias: true,
                    powerPreference: 'high-performance',
                    alpha: true,
                }}
                style={{ background: 'transparent' }}
            >
                <Suspense fallback={null}>
                    <Scene />
                </Suspense>
            </Canvas>
        </div>
    );
}