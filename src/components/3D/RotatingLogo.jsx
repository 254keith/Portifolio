import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const RotatingLogo = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group>
      {/* Main Rotating Cube */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={meshRef} position={[0, 0, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial 
            color="#00ffff" 
            emissive="#00ffff"
            emissiveIntensity={0.2}
            transparent
            opacity={0.8}
            wireframe
          />
        </mesh>
      </Float>

      {/* 3D Text Alternative - Using geometric shapes */}
      <Float speed={1} rotationIntensity={0.3} floatIntensity={0.3}>
        <group position={[0, 0, 1.5]}>
          {/* K letter representation */}
          <mesh position={[-0.3, 0, 0]}>
            <boxGeometry args={[0.1, 0.8, 0.1]} />
            <meshStandardMaterial 
              color="#ffffff" 
              emissive="#00ffff"
              emissiveIntensity={0.3}
            />
          </mesh>
          <mesh position={[-0.1, 0.2, 0]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.1, 0.4, 0.1]} />
            <meshStandardMaterial 
              color="#ffffff" 
              emissive="#00ffff"
              emissiveIntensity={0.3}
            />
          </mesh>
          <mesh position={[-0.1, -0.2, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <boxGeometry args={[0.1, 0.4, 0.1]} />
            <meshStandardMaterial 
              color="#ffffff" 
              emissive="#00ffff"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      </Float>

      {/* Orbiting Spheres */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 4) * 3,
            Math.sin(i * Math.PI / 4) * 3,
            0
          ]}
        >
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial 
            color={i % 2 === 0 ? "#00ffff" : "#ff00ff"}
            emissive={i % 2 === 0 ? "#00ffff" : "#ff00ff"}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

export default RotatingLogo;
