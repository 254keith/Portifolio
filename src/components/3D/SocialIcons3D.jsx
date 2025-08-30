import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const SocialIcons3D = ({ socialLinks }) => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      {socialLinks.map((social, index) => (
        <Float
          key={social.name}
          speed={1 + index * 0.2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <mesh
            position={[
              Math.cos(index * Math.PI / 2) * 3,
              Math.sin(index * Math.PI / 2) * 3,
              0
            ]}
          >
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial 
              color={social.color}
              emissive={social.color}
              emissiveIntensity={0.3}
              transparent
              opacity={0.8}
              wireframe
            />
          </mesh>
        </Float>
      ))}

      {/* Connecting Lines */}
      {socialLinks.map((social, index) => 
        socialLinks.slice(index + 1).map((otherSocial, otherIndex) => (
          <line key={`${index}-${otherIndex}`}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([
                  Math.cos(index * Math.PI / 2) * 3,
                  Math.sin(index * Math.PI / 2) * 3,
                  0,
                  Math.cos((index + otherIndex + 1) * Math.PI / 2) * 3,
                  Math.sin((index + otherIndex + 1) * Math.PI / 2) * 3,
                  0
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

export default SocialIcons3D;
