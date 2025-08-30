import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Avatar3D = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Head */}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial 
          color="#8B4513" 
          emissive="#8B4513"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Body */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.4, 0.6, 1.5, 8]} />
        <meshStandardMaterial 
          color="#4169E1" 
          emissive="#4169E1"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.8, -0.2, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 8]} />
        <meshStandardMaterial 
          color="#4169E1" 
          emissive="#4169E1"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0.8, -0.2, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 8]} />
        <meshStandardMaterial 
          color="#4169E1" 
          emissive="#4169E1"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Name - Using geometric representation */}
      <group position={[0, -2, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.2, 0.3, 0.1]} />
          <meshStandardMaterial 
            color="#00ffff" 
            emissive="#00ffff"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Orbiting Elements */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 4) * 2,
            Math.sin(i * Math.PI / 4) * 2,
            0
          ]}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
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

export default Avatar3D;
