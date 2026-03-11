import React, { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'

function OrbField() {
  const group = useRef()
  const orbs = useMemo(() => {
    const items = []
    for (let i = 0; i < 18; i += 1) {
      items.push({
        key: i,
        position: [
          (Math.random() - 0.5) * 7,
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 4
        ],
        scale: 0.25 + Math.random() * 0.5
      })
    }
    return items
  }, [])

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = state.clock.getElapsedTime() * 0.06
  })

  return (
    <group ref={group}>
      {orbs.map((o) => (
        <Float
          key={o.key}
          speed={1}
          rotationIntensity={0.6}
          floatIntensity={1.2}
        >
          <mesh position={o.position} scale={o.scale}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#a78bfa"
              roughness={0.25}
              metalness={0.75}
              emissive="#4c1d95"
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

export default function ThreeBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(250,204,21,0.25),transparent_55%),radial-gradient(900px_circle_at_80%_25%,rgba(167,139,250,0.22),transparent_55%),radial-gradient(1000px_circle_at_50%_80%,rgba(34,211,238,0.18),transparent_60%)]" />
      <Canvas
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0.2, 6.2], fov: 50 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 2, 4]} intensity={1.0} />
        <Suspense fallback={null}>
          <Environment preset="city" />
          <OrbField />
        </Suspense>
      </Canvas>
    </div>
  )
}

