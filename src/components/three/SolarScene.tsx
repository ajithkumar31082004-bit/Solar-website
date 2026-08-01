import React, { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Float, Sphere, Box } from '@react-three/drei'
import * as THREE from 'three'

// Individual Solar Panel
const SolarPanel: React.FC<{ position: [number, number, number]; rotation?: [number, number, number] }> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.05 + rotation[1]
    }
  })

  return (
    <group position={position} rotation={rotation}>
      {/* Panel Frame */}
      <Box ref={meshRef} args={[1.8, 1.2, 0.05]}>
        <meshStandardMaterial
          color="#1e3a5f"
          metalness={0.8}
          roughness={0.2}
          emissive="#0d2840"
        />
      </Box>
      {/* Solar cells grid */}
      <Box args={[1.6, 1.0, 0.06]} position={[0, 0, 0.01]}>
        <meshStandardMaterial
          color="#0a2d4d"
          metalness={0.5}
          roughness={0.1}
          emissive="#102040"
          emissiveIntensity={0.3}
        />
      </Box>
      {/* Cell lines horizontal */}
      {[-0.3, 0, 0.3].map((y, i) => (
        <Box key={i} args={[1.5, 0.01, 0.07]} position={[0, y, 0.025]}>
          <meshStandardMaterial color="#FDB813" emissive="#FDB813" emissiveIntensity={0.5} />
        </Box>
      ))}
      {/* Cell lines vertical */}
      {[-0.5, 0, 0.5].map((x, i) => (
        <Box key={i} args={[0.01, 0.9, 0.07]} position={[x, 0, 0.025]}>
          <meshStandardMaterial color="#FDB813" emissive="#FDB813" emissiveIntensity={0.5} />
        </Box>
      ))}
      {/* Support pole */}
      <Box args={[0.08, 1.5, 0.08]} position={[0, -1.2, 0]}>
        <meshStandardMaterial color="#888" metalness={0.9} roughness={0.1} />
      </Box>
      {/* Base */}
      <Box args={[0.5, 0.08, 0.5]} position={[0, -1.95, 0]}>
        <meshStandardMaterial color="#666" metalness={0.7} roughness={0.3} />
      </Box>
    </group>
  )
}

// Solar Farm Grid
const SolarFarm: React.FC = () => {
  const panels = [
    { pos: [-4, -1, -3], rot: [-0.2, 0, 0] },
    { pos: [-2, -1, -3], rot: [-0.2, 0, 0] },
    { pos: [0, -1, -3], rot: [-0.2, 0, 0] },
    { pos: [2, -1, -3], rot: [-0.2, 0, 0] },
    { pos: [4, -1, -3], rot: [-0.2, 0, 0] },
    { pos: [-3, -1, -5.5], rot: [-0.2, 0, 0] },
    { pos: [-1, -1, -5.5], rot: [-0.2, 0, 0] },
    { pos: [1, -1, -5.5], rot: [-0.2, 0, 0] },
    { pos: [3, -1, -5.5], rot: [-0.2, 0, 0] },
    { pos: [-2, -1, -8], rot: [-0.2, 0, 0] },
    { pos: [0, -1, -8], rot: [-0.2, 0, 0] },
    { pos: [2, -1, -8], rot: [-0.2, 0, 0] },
  ]

  return (
    <group>
      {panels.map((p, i) => (
        <SolarPanel
          key={i}
          position={p.pos as [number, number, number]}
          rotation={p.rot as [number, number, number]}
        />
      ))}
    </group>
  )
}

// Animated Sun
const AnimatedSun: React.FC = () => {
  const sunRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (sunRef.current) {
      sunRef.current.rotation.z += 0.003
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05
      glowRef.current.scale.setScalar(scale)
    }
  })

  return (
    <group position={[6, 5, -15]}>
      {/* Core */}
      <Sphere ref={sunRef} args={[1.5, 32, 32]}>
        <meshStandardMaterial
          color="#FDB813"
          emissive="#FF8C00"
          emissiveIntensity={3}
          roughness={0.2}
        />
      </Sphere>
      {/* Glow halo */}
      <Sphere ref={glowRef} args={[2.2, 32, 32]}>
        <meshStandardMaterial
          color="#FDB813"
          transparent
          opacity={0.15}
          emissive="#FDB813"
          emissiveIntensity={1}
        />
      </Sphere>
      {/* Outer glow */}
      <Sphere args={[3, 32, 32]}>
        <meshStandardMaterial
          color="#FF8C00"
          transparent
          opacity={0.05}
          emissive="#FF6B00"
          emissiveIntensity={0.5}
        />
      </Sphere>
      {/* Point light */}
      <pointLight color="#FDB813" intensity={3} distance={50} />
    </group>
  )
}

// Floating Energy Orbs
const EnergyOrbs: React.FC = () => {
  const orbsData = Array.from({ length: 12 }, (_, i) => ({
    pos: [
      (Math.random() - 0.5) * 16,
      Math.random() * 6 - 1,
      (Math.random() - 0.5) * 12 - 4,
    ] as [number, number, number],
    speed: 0.3 + Math.random() * 0.5,
    offset: Math.random() * Math.PI * 2,
    color: ['#FDB813', '#2563EB', '#10B981'][i % 3],
  }))

  return (
    <>
      {orbsData.map((orb, i) => (
        <Float key={i} speed={orb.speed} rotationIntensity={0.5} floatIntensity={1}>
          <Sphere args={[0.06 + Math.random() * 0.06, 16, 16]} position={orb.pos}>
            <meshStandardMaterial
              color={orb.color}
              emissive={orb.color}
              emissiveIntensity={2}
              transparent
              opacity={0.8}
            />
          </Sphere>
        </Float>
      ))}
    </>
  )
}

// Ground plane
const Ground: React.FC = () => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]} receiveShadow>
    <planeGeometry args={[60, 40]} />
    <meshStandardMaterial
      color="#0a1628"
      roughness={0.8}
      metalness={0.1}
    />
  </mesh>
)

// Mouse tracking camera
const CameraRig: React.FC = () => {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame(() => {
    camera.position.x += (mouse.current.x * 1.5 - camera.position.x) * 0.02
    camera.position.y += (mouse.current.y * 0.8 + 2 - camera.position.y) * 0.02
    camera.lookAt(0, 0, -5)
  })

  return null
}

// Main Solar Scene
const SolarScene: React.FC = () => {
  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      shadows
      className="w-full h-full"
    >
      {/* Lighting */}
      <ambientLight intensity={0.3} color="#1a2040" />
      <directionalLight
        position={[6, 5, -5]}
        intensity={2}
        color="#FDB813"
        castShadow
      />
      <pointLight position={[-5, 3, 5]} intensity={0.5} color="#2563EB" />
      <pointLight position={[5, 3, 5]} intensity={0.3} color="#10B981" />

      {/* Environment */}
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

      {/* Camera rig */}
      <CameraRig />

      {/* Scene Elements */}
      <AnimatedSun />
      <SolarFarm />
      <EnergyOrbs />
      <Ground />

      {/* Atmospheric fog */}
      <fog attach="fog" args={['#0a0f20', 15, 40]} />
    </Canvas>
  )
}

export default SolarScene
