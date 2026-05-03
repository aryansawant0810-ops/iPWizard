'use client';

import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

function Scene() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer, viewport } = useThree();

  useFrame((state) => {
    if (!meshRef.current) return;

    const t = state.clock.getElapsedTime();
    
    // Floating animation (sine wave)
    meshRef.current.position.y = Math.sin(t * 1.5) * 0.15;
    
    // Scroll rotation
    const scrollY = window.scrollY;
    meshRef.current.rotation.z = scrollY * 0.002;

    // Mouse Follow Tilt
    const targetRotationX = (pointer.y * viewport.height) / 10;
    const targetRotationY = (pointer.x * viewport.width) / 10;
    
    // Smooth interpolation
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetRotationX,
      0.05
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetRotationY + t * 0.2, // Base continuous rotation added
      0.05
    );
  });

  return (
    <Icosahedron ref={meshRef} args={[2.5, 0]}>
      <meshPhysicalMaterial
        color="#ffffff"
        transmission={1}
        roughness={0.1}
        thickness={2}
        ior={1.5}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </Icosahedron>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {/* 
        Pointer events are set to 'auto' only on the Canvas wrapper 
        so it doesn't block the UI buttons but can still receive mouse data if desired.
        Better yet, react-three-fiber handles global mouse through window if configured,
        but we can just leave pointer-events-none on wrapper to not block clicks on UI, 
        and pointer events will still work for pointer coordinates? Actually, r3f needs pointer events to track mouse.
        Let's allow pointer events but keep z-index 0.
      */}
      <div className="w-full h-full pointer-events-auto">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#00d2ff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d2ff" />
          <Scene />
        </Canvas>
      </div>
    </div>
  );
}
