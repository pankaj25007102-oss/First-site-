import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useVibe } from '../../context/VibeContext';

interface FunkyMeshProps {
  mouse: { nX: number; nY: number };
}

export const FunkyMesh: React.FC<FunkyMeshProps> = ({ mouse }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { activeVibe, config } = useVibe();

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();

    // Base rotation that changes over time, modified by mouse movement
    meshRef.current.rotation.x = time * config.meshSpeed * 0.15 + mouse.nY * 0.5;
    meshRef.current.rotation.y = time * config.meshSpeed * 0.1 + mouse.nX * 0.5;

    // Small floating bounce effect
    meshRef.current.position.y = Math.sin(time * 1.5) * 0.15;
  });

  // Switch 3D mesh type and material based on theme
  if (activeVibe === 'cyber') {
    return (
      <mesh ref={meshRef} scale={[1.4, 1.4, 1.4]} castShadow receiveShadow>
        <torusKnotGeometry args={[1, 0.35, 120, 16]} />
        <MeshDistortMaterial
          color={config.meshColor}
          attach="material"
          distort={0.4}
          speed={config.meshSpeed}
          wireframe={true}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    );
  }

  if (activeVibe === 'acid') {
    return (
      <mesh ref={meshRef} scale={[1.5, 1.5, 1.5]} castShadow receiveShadow>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshWobbleMaterial
          color={config.meshColor}
          attach="material"
          factor={0.7} // strength of wobble
          speed={config.meshSpeed * 1.5}
          roughness={0.05} // highly glossy / liquid look
          metalness={0.1}
        />
      </mesh>
    );
  }

  // Retro Theme: Y2K Retro Torus with wireframe overlay & glow
  return (
    <group>
      <mesh ref={meshRef} scale={[1.3, 1.3, 1.3]}>
        <octahedronGeometry args={[1.2, 2]} />
        <MeshDistortMaterial
          color={config.meshColor}
          attach="material"
          distort={0.3}
          speed={config.meshSpeed}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
      {/* Outer spinning wireframe helper */}
      <mesh rotation={[0.5, 0.5, 0.5]} scale={[1.6, 1.6, 1.6]}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshBasicMaterial
          color="#ffb800"
          wireframe={true}
          transparent={true}
          opacity={0.15}
        />
      </mesh>
    </group>
  );
};
