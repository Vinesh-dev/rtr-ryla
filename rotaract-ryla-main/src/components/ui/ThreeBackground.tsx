import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

function FloatingShapes() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5
    }
  })

  return (
    <group ref={group}>
      {/* @ts-ignore: R3F type mismatch with THREE 174 */}
      <mesh position={[-8, -2, -10]} rotation={new THREE.Euler(0.5, 0.2, 0)}>
        <icosahedronGeometry args={[3, 0]} />
        <meshStandardMaterial color="#1c5a3b" wireframe transparent opacity={0.4} />
      </mesh>
      {/* @ts-ignore: R3F type mismatch with THREE 174 */}
      <mesh position={[8, 3, -15]} rotation={new THREE.Euler(-0.5, 0.8, 0)}>
        <octahedronGeometry args={[4, 0]} />
        <meshStandardMaterial color="#d9b56a" wireframe transparent opacity={0.3} />
      </mesh>
      {/* @ts-ignore: R3F type mismatch with THREE 174 */}
      <mesh position={[0, -5, -8]} rotation={new THREE.Euler(0.2, -0.4, 0.1)}>
        <torusGeometry args={[3, 0.8, 16, 100]} />
        <meshStandardMaterial color="#15422b" wireframe transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-80" style={{ mixBlendMode: 'screen' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <fog attach="fog" args={['#071610', 10, 40]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#d9b56a" />
        <FloatingShapes />
      </Canvas>
    </div>
  )
}
