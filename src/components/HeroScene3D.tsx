"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
  PerspectiveCamera,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

function FruitBowl() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.2;
    groupRef.current.position.y = Math.sin(t) * 0.1;

    // Mouse parallax
    const { x, y } = state.mouse;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y * 0.2, 0.1);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, x * 0.2, 0.1);
  });

  return (
    <group ref={groupRef}>
      {/* Central stylized "bowl" or large base fruit */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[1.5, 32, 32]} />
          <MeshDistortMaterial
            color="#F5A623"
            speed={2}
            distort={0.3}
            radius={1}
          />
        </mesh>
      </Float>

      {/* Floating small fruit-like spheres representing berries */}
      {[...Array(6)].map((_, i) => (
        <Float
          key={i}
          speed={2}
          rotationIntensity={1}
          floatIntensity={1}
          position={[
            Math.sin(i * 1.5) * 2.5,
            Math.cos(i * 1.5) * 2.5,
            Math.sin(i * 2) * 1,
          ]}
        >
          <mesh>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#E30B5D" : "#4F86F7"}
              roughness={0.1}
              metalness={0.2}
            />
          </mesh>
        </Float>
      ))}

      {/* Kiwi-like slice */}
      <Float speed={1.2} position={[2, 1, 0.5]}>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.1, 32]} />
          <meshStandardMaterial color="#3D5A34" />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene3D() {
  return (
    <div className="w-full h-full min-h-[400px] lg:min-h-[600px] cursor-grab active:cursor-grabbing">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={40} />
        <ambientLight intensity={0.7} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          intensity={1}
          castShadow
        />
        <Suspense fallback={null}>
          <FruitBowl />
          <Environment preset="studio" />
          <ContactShadows
            position={[0, -3.5, 0]}
            opacity={0.4}
            scale={10}
            blur={2.5}
            far={4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
