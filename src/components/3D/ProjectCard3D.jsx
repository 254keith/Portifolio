import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ProjectCard3D = ({ project, position = [0, 0, 0], onClick }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Main Card */}
      <mesh ref={meshRef} onClick={onClick}>
        <boxGeometry args={[2, 1.5, 0.2]} />
        <meshStandardMaterial 
          color={project.color}
          emissive={project.color}
          emissiveIntensity={0.2}
          transparent
          opacity={0.8}
          wireframe
        />
      </mesh>

      {/* Project Title - Using geometric representation */}
      <group position={[0, 0.5, 0.2]}>
        <mesh>
          <boxGeometry args={[1.5, 0.2, 0.05]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive={project.color}
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Category Badge */}
      <mesh position={[-0.8, -0.5, 0.2]}>
        <boxGeometry args={[0.8, 0.2, 0.05]} />
        <meshStandardMaterial 
          color="#333333" 
          emissive="#333333"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Featured Star */}
      {project.featured && (
        <mesh position={[0.8, 0.5, 0.2]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial 
            color="#FFD700" 
            emissive="#FFD700"
            emissiveIntensity={0.5}
          />
        </mesh>
      )}

      {/* Orbiting Elements */}
      {[...Array(4)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 2) * 3,
            Math.sin(i * Math.PI / 2) * 3,
            0
          ]}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial 
            color={project.color}
            emissive={project.color}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

export default ProjectCard3D;
