import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const TechStack3D = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  const techItems = [
    { name: 'React', color: '#61DAFB', position: [3, 2, 0] },
    { name: 'Three.js', color: '#00FF00', position: [-3, 2, 0] },
    { name: 'Node.js', color: '#339933', position: [0, 3, 0] },
    { name: 'TypeScript', color: '#3178C6', position: [0, -3, 0] },
    { name: 'Tailwind', color: '#06B6D4', position: [3, -2, 0] },
    { name: 'Vite', color: '#646CFF', position: [-3, -2, 0] }
  ];

  return (
    <group ref={groupRef}>
      {techItems.map((tech, index) => (
        <Float
          key={tech.name}
          speed={1 + index * 0.2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <mesh position={tech.position}>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial 
              color={tech.color}
              emissive={tech.color}
              emissiveIntensity={0.3}
              transparent
              opacity={0.8}
              wireframe
            />
          </mesh>
        </Float>
      ))}

      {/* Connecting Lines */}
      {techItems.map((tech, index) => 
        techItems.slice(index + 1).map((otherTech, otherIndex) => (
          <line key={`${index}-${otherIndex}`}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([
                  ...tech.position,
                  ...otherTech.position
                ])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#00ffff" opacity={0.3} transparent />
          </line>
        ))
      )}
    </group>
  );
};

export default TechStack3D;
