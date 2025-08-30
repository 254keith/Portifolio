import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const FloatingElements = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  const elements = [
    { type: 'sphere', color: '#00ffff', size: 0.1, position: [5, 2, -3] },
    { type: 'cube', color: '#ff00ff', size: 0.15, position: [-4, -1, 2] },
    { type: 'torus', color: '#ffff00', size: 0.2, position: [3, -3, -1] },
    { type: 'octahedron', color: '#00ff00', size: 0.12, position: [-2, 3, 1] },
    { type: 'tetrahedron', color: '#ff8800', size: 0.1, position: [1, -2, -4] },
  ];

  const renderElement = (element, index) => {
    const { type, color, size, position } = element;
    
    return (
      <Float
        key={index}
        speed={1 + index * 0.5}
        rotationIntensity={0.5}
        floatIntensity={0.5}
      >
        <mesh position={position}>
          {type === 'sphere' && <sphereGeometry args={[size, 16, 16]} />}
          {type === 'cube' && <boxGeometry args={[size * 2, size * 2, size * 2]} />}
          {type === 'torus' && <torusGeometry args={[size, size * 0.3, 16, 32]} />}
          {type === 'octahedron' && <octahedronGeometry args={[size]} />}
          {type === 'tetrahedron' && <tetrahedronGeometry args={[size]} />}
          
          <meshStandardMaterial 
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            transparent
            opacity={0.8}
            wireframe
          />
        </mesh>
      </Float>
    );
  };

  return (
    <group ref={groupRef}>
      {elements.map((element, index) => renderElement(element, index))}
      
      {/* Particle System */}
      {[...Array(50)].map((_, i) => (
        <mesh
          key={`particle-${i}`}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
          ]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial 
            color={i % 3 === 0 ? "#00ffff" : i % 3 === 1 ? "#ff00ff" : "#ffff00"}
            emissive={i % 3 === 0 ? "#00ffff" : i % 3 === 1 ? "#ff00ff" : "#ffff00"}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

export default FloatingElements;
