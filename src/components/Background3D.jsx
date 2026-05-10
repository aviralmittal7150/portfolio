import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

function FloatingSphere() {
  const meshRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = Math.cos(t / 4) * 0.15
    meshRef.current.rotation.y = Math.sin(t / 3) * 0.15
  })

  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} position={[3, 0, -2]}>
        <Sphere args={[1.6, 128, 128]}>
          <MeshDistortMaterial
            color="#4338ca"
            attach="material"
            distort={0.35}
            speed={1.5}
            roughness={0.2}
            metalness={0.9}
            transparent
            opacity={0.6}
          />
        </Sphere>
      </mesh>
    </Float>
  )
}

function SmallOrb({ position, color, size = 0.3 }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    ref.current.position.y = position[1] + Math.sin(t * 0.8 + position[0]) * 0.5
  })

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.25}
        roughness={0.5}
        metalness={0.8}
      />
    </mesh>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#6366f1" />
      <pointLight position={[-10, -5, 5]} intensity={0.4} color="#a78bfa" />

      <FloatingSphere />
      <SmallOrb position={[-4, 2, -3]} color="#6366f1" size={0.4} />
      <SmallOrb position={[5, -3, -4]} color="#a78bfa" size={0.25} />
      <SmallOrb position={[-2, -2, -2]} color="#818cf8" size={0.2} />
    </>
  )
}

export default function Background3D() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
