import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const DynamicLighting = ({ mousePosition = { x: 0, y: 0 }, scrollProgress = 0 }) => {
  const light1Ref = useRef();
  const light2Ref = useRef();
  const light3Ref = useRef();

  useFrame((state) => {
    if (!light1Ref.current || !light2Ref.current || !light3Ref.current) return;

    const time = state.clock.elapsedTime;

    // Dynamic light positions based on mouse
    light1Ref.current.position.x = mousePosition.x * 10;
    light1Ref.current.position.y = mousePosition.y * 10;
    light1Ref.current.position.z = 5 + Math.sin(time) * 2;

    // Orbiting lights
    light2Ref.current.position.x = Math.cos(time * 0.5) * 8;
    light2Ref.current.position.y = Math.sin(time * 0.5) * 8;
    light2Ref.current.position.z = 3 + Math.sin(time * 2) * 2;

    light3Ref.current.position.x = Math.cos(time * 0.3 + Math.PI) * 6;
    light3Ref.current.position.y = Math.sin(time * 0.3 + Math.PI) * 6;
    light3Ref.current.position.z = 4 + Math.cos(time * 1.5) * 2;

    // Dynamic colors based on scroll
    const hue1 = (scrollProgress * 0.3 + time * 0.1) % 1;
    const hue2 = (scrollProgress * 0.2 + time * 0.15) % 1;
    const hue3 = (scrollProgress * 0.4 + time * 0.08) % 1;

    light1Ref.current.color.setHSL(hue1, 0.8, 0.6);
    light2Ref.current.color.setHSL(hue2, 0.8, 0.6);
    light3Ref.current.color.setHSL(hue3, 0.8, 0.6);

    // Dynamic intensity
    light1Ref.current.intensity = 2 + Math.sin(time * 3) * 0.5;
    light2Ref.current.intensity = 1.5 + Math.cos(time * 2) * 0.3;
    light3Ref.current.intensity = 1 + Math.sin(time * 4) * 0.4;
  });

  return (
    <>
      {/* Main dynamic light following mouse */}
      <pointLight
        ref={light1Ref}
        position={[0, 0, 5]}
        intensity={2}
        color="#00ffff"
        distance={20}
        decay={2}
      />

      {/* Orbiting light 1 */}
      <pointLight
        ref={light2Ref}
        position={[8, 0, 3]}
        intensity={1.5}
        color="#ff00ff"
        distance={15}
        decay={2}
      />

      {/* Orbiting light 2 */}
      <pointLight
        ref={light3Ref}
        position={[-6, 0, 4]}
        intensity={1}
        color="#ffff00"
        distance={12}
        decay={2}
      />

      {/* Ambient light with dynamic color */}
      <ambientLight intensity={0.3} color="#404040" />

      {/* Hemisphere light for better depth */}
      <hemisphereLight
        intensity={0.2}
        color="#ffffff"
        groundColor="#000000"
      />
    </>
  );
};

export default DynamicLighting;
