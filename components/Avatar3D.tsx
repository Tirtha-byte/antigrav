"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

function AIOrb({ isHovered }: { isHovered: boolean }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Gentle rotation
            meshRef.current.rotation.y += 0.01;
            meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime()) * 0.2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere args={[1.2, 32, 32]} ref={meshRef}>
                <MeshDistortMaterial
                    color={isHovered ? "#818cf8" : "#6366f1"}
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                    metalness={0.8}
                />
            </Sphere>
        </Float>
    );
}

export function Avatar3D() {
    const [hovered, setHover] = useState(false);

    return (
        <div
            className="h-[200px] w-full cursor-pointer transition-all duration-500 ease-in-out"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            <Canvas camera={{ position: [0, 0, 4] }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#c084fc" />
                <AIOrb isHovered={hovered} />
            </Canvas>
        </div>
    );
}
