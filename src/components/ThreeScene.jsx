import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Stars, Environment, MeshTransmissionMaterial } from '@react-three/drei'

function SpinningTorus({ position=[0,0,0] }) {
  const ref = useRef()
  useFrame((state, delta) => {
    ref.current.rotation.x += delta * 0.3
    ref.current.rotation.y += delta * 0.5
  })
  return (
    <Float floatIntensity={1.5} rotationIntensity={0.6}>
      <mesh ref={ref} position={position}>
        <torusKnotGeometry args={[1, 0.35, 220, 32, 2, 3]} />
        <meshStandardMaterial emissive="#7a5cff" emissiveIntensity={1.2} metalness={0.4} roughness={0.2} />
      </mesh>
    </Float>
  )
}

function GlassSphere({ position=[0,0,0] }) {
  return (
    <Float floatIntensity={1.2}>
      <mesh position={position}>
        <icosahedronGeometry args={[1.2, 0]} />
        <MeshTransmissionMaterial thickness={0.6} anisotropy={0.1} distortion={0.15} />
      </mesh>
    </Float>
  )
}

export default function ThreeScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 55 }} dpr={[1, 2]}>
      <color attach="background" args={[0.02, 0.02, 0.06]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[6, 8, 4]} intensity={1.2} />
      <Suspense fallback={null}>
        <Stars radius={60} depth={40} count={3000} factor={4} fade />
        <Environment preset="city" />
        <SpinningTorus position={[-2.2, 0.4, -1]} />
        <GlassSphere position={[2.4, -0.3, 0.5]} />
      </Suspense>
      <OrbitControls enablePan={false} />
    </Canvas>
  )
}
