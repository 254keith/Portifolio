import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SkillIcon3D = ({ skill, position = [0, 0, 0] }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const getGeometry = () => {
    switch (skill.name.toLowerCase()) {
      case 'react':
        return <boxGeometry args={[1, 1, 1]} />;
      case 'three.js':
        return <sphereGeometry args={[0.7, 16, 16]} />;
      case 'node.js':
        return <cylinderGeometry args={[0.5, 0.5, 1.5, 8]} />;
      case 'typescript':
        return <octahedronGeometry args={[0.7]} />;
      case 'database':
        return <torusGeometry args={[0.6, 0.2, 16, 32]} />;
      case 'ui/ux':
        return <tetrahedronGeometry args={[0.7]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  return (
    <group position={position}>
      {/* Main Icon */}
      <mesh ref={meshRef}>
        {getGeometry()}
        <meshStandardMaterial 
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.8}
          wireframe
        />
      </mesh>

      {/* Skill Name - Using geometric representation */}
      <group position={[0, -1.5, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.8, 0.2, 0.1]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive={skill.color}
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      {/* Orbiting Particles */}
      {[...Array(6)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 3) * 2,
            Math.sin(i * Math.PI / 3) * 2,
            0
          ]}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial 
            color={skill.color}
            emissive={skill.color}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

export default SkillIcon3D;
