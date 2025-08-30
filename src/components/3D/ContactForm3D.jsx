import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ContactForm3D = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Form Container */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 2, 0.2]} />
        <meshStandardMaterial 
          color="#1a1a1a" 
          emissive="#1a1a1a"
          emissiveIntensity={0.1}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Form Fields */}
      <mesh position={[0, 0.5, 0.2]}>
        <boxGeometry args={[2, 0.3, 0.05]} />
        <meshStandardMaterial 
          color="#333333" 
          emissive="#333333"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0.2]}>
        <boxGeometry args={[2, 0.3, 0.05]} />
        <meshStandardMaterial 
          color="#333333" 
          emissive="#333333"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, -0.5, 0.2]}>
        <boxGeometry args={[2, 0.6, 0.05]} />
        <meshStandardMaterial 
          color="#333333" 
          emissive="#333333"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Submit Button */}
      <mesh position={[0, -1.2, 0.2]}>
        <boxGeometry args={[1, 0.4, 0.1]} />
        <meshStandardMaterial 
          color="#00ffff" 
          emissive="#00ffff"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Labels - Using geometric representations */}
      <group position={[-1.2, 0.5, 0.3]}>
        <mesh>
          <boxGeometry args={[0.6, 0.1, 0.02]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#00ffff"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      <group position={[-1.2, 0, 0.3]}>
        <mesh>
          <boxGeometry args={[0.6, 0.1, 0.02]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#00ffff"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      <group position={[-1.2, -0.5, 0.3]}>
        <mesh>
          <boxGeometry args={[0.8, 0.1, 0.02]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#00ffff"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      <group position={[-0.4, -1.2, 0.3]}>
        <mesh>
          <boxGeometry args={[0.4, 0.1, 0.02]} />
          <meshStandardMaterial 
            color="#000000" 
            emissive="#000000"
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* Orbiting Elements */}
      {[...Array(6)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 3) * 4,
            Math.sin(i * Math.PI / 3) * 4,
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

export default ContactForm3D;
