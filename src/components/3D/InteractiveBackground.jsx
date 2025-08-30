import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const InteractiveBackground = () => {
  const groupRef = useRef();
  const lightRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
    
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 10;
      lightRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.5) * 10;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Dynamic Lighting */}
      <pointLight
        ref={lightRef}
        position={[0, 5, 5]}
        intensity={1}
        color="#00ffff"
        distance={20}
        decay={2}
      />
      
      <pointLight
        position={[0, -5, -5]}
        intensity={0.5}
        color="#ff00ff"
        distance={15}
        decay={2}
      />

      {/* Background Grid */}
      <gridHelper
        args={[50, 50, "#00ffff", "#00ffff"]}
        position={[0, -10, 0]}
        opacity={0.1}
        transparent
      />

      {/* Floating Rings */}
      {[...Array(5)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.sin(i * Math.PI / 2.5) * 15,
            Math.cos(i * Math.PI / 2.5) * 5,
            Math.sin(i * Math.PI / 3) * 10
          ]}
          rotation={[Math.PI / 2, 0, i * Math.PI / 4]}
        >
          <torusGeometry args={[2, 0.1, 16, 32]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#00ffff" : "#ff00ff"}
            emissive={i % 2 === 0 ? "#00ffff" : "#ff00ff"}
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
            wireframe
          />
        </mesh>
      ))}

      {/* Ambient Occlusion */}
      <ambientLight intensity={0.1} />
    </group>
  );
};

export default InteractiveBackground;
