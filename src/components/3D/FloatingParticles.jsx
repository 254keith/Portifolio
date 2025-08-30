import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const FloatingParticles = () => {
  const particlesRef = useRef();
  const particles = useRef([]);

  // Initialize particles
  React.useEffect(() => {
    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      colors[i * 3] = Math.random() * 0.5 + 0.5; // R
      colors[i * 3 + 1] = Math.random() * 0.5 + 0.5; // G
      colors[i * 3 + 2] = Math.random() * 0.5 + 0.5; // B

      sizes[i] = Math.random() * 0.1 + 0.05;
    }

    particles.current = { positions, colors, sizes };
  }, []);

  useFrame((state) => {
    if (particlesRef.current && particles.current.positions) {
      const positions = particles.current.positions;
      const time = state.clock.elapsedTime;

      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(time + i) * 0.001;
        positions[i] += Math.cos(time + i) * 0.001;
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.current.positions?.length / 3 || 0}
          array={particles.current.positions || new Float32Array()}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particles.current.colors?.length / 3 || 0}
          array={particles.current.colors || new Float32Array()}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={particles.current.sizes?.length || 0}
          array={particles.current.sizes || new Float32Array()}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

export default FloatingParticles;
