import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface WeatherVisualsProps {
  weatherType: 'rain' | 'sunny' | 'cloudy' | 'wind'
}

const particleCount = 2000
const rainPositions = new Float32Array(particleCount * 3)

for (let i = 0; i < particleCount * 3; i += 3) {
  rainPositions[i] = (Math.random() - 0.5) * 10
  rainPositions[i + 1] = Math.random() * 10
  rainPositions[i + 2] = (Math.random() - 0.5) * 10
}

const RainParticles: React.FC = () => {
  const rainRef = useRef<THREE.Points>(null)

  useFrame(() => {
    if (!rainRef.current) return

    const pos = rainRef.current.geometry.attributes.position
    const posArray = pos.array as Float32Array

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i + 1] -= 0.1
      if (posArray[i + 1] < -5) {
        posArray[i + 1] = 5
      }
    }

    pos.needsUpdate = true
  })

  return (
    <points ref={rainRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[rainPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial color="#3b82f6" size={0.05} sizeAttenuation />
    </points>
  )
}

const SunnyParticles: React.FC = () => {
  const sunRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (!sunRef.current) return
    sunRef.current.rotation.z += 0.005
  })

  return (
    <mesh ref={sunRef} position={[3, 3, 0]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color="#fbbf24"
        emissive="#f59e0b"
        emissiveIntensity={1}
      />
    </mesh>
  )
}

const WeatherVisuals: React.FC<WeatherVisualsProps> = ({ weatherType }) => {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.8} />

      {weatherType === 'rain' && <RainParticles />}
      {weatherType === 'sunny' && <SunnyParticles />}
    </Canvas>
  )
}

export default WeatherVisuals
