import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere } from '@react-three/drei'
import * as THREE from 'three'

interface SeedGrowthProps {
  isGrowing: boolean
}

const particleCount = 1000
const particlePositions = new Float32Array(particleCount * 3)

for (let i = 0; i < particleCount * 3; i += 3) {
  particlePositions[i] = (Math.random() - 0.5) * 10
  particlePositions[i + 1] = (Math.random() - 0.5) * 10
  particlePositions[i + 2] = (Math.random() - 0.5) * 10
}

const Seed: React.FC<SeedGrowthProps> = ({ isGrowing }) => {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return

    if (isGrowing) {
      const elapsed = state.clock.getElapsedTime()
      groupRef.current.scale.set(
        Math.min(1, elapsed * 0.5),
        Math.min(1, elapsed * 0.5),
        Math.min(1, elapsed * 0.5)
      )
      groupRef.current.position.y = Math.sin(elapsed * 2) * 0.5
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#10b981"
          metalness={0.4}
          roughness={0.7}
          emissive="#34d399"
          emissiveIntensity={0.5}
        />
      </mesh>

      <Float>
        <Sphere args={[0.3, 32, 32]} position={[2, 1, 0]}>
          <meshStandardMaterial color="#34d399" wireframe />
        </Sphere>
      </Float>
    </group>
  )
}

const ParticleSystem: React.FC = () => {
  const particlesRef = useRef<THREE.Points>(null)

  useFrame(() => {
    if (!particlesRef.current) return
    particlesRef.current.rotation.x += 0.0001
    particlesRef.current.rotation.y += 0.0002
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlePositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial color="#10b981" size={0.05} sizeAttenuation />
    </points>
  )
}

const SeedGrowthCanvas: React.FC<SeedGrowthProps> = ({ isGrowing }) => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Seed isGrowing={isGrowing} />
      <ParticleSystem />
    </Canvas>
  )
}

export default SeedGrowthCanvas
