"use client"

import { useRef, useEffect, useState, useMemo, memo } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { MeshDistortMaterial, Environment } from "@react-three/drei"
import * as THREE from "three"
import { Vector3 } from "three"
import { motion } from "framer-motion"

interface FloatingSphereProps {
  position: [number, number, number];
  color?: string;
  speed?: number;
  distort?: number;
  complexity?: number;
  size?: number;
}

const FloatingSphere = memo(function FloatingSphere({ 
  position, 
  size = 1, 
  color = "#ff9999", 
  speed = 1, 
  distort = 0.3, 
  complexity = 1 
}: FloatingSphereProps) {
  const sphereRef = useRef<THREE.Mesh>(null)
  const initialPosition = useRef(new Vector3(...position)).current
  const timeOffset = useRef(Math.random() * 1000).current

  const geometry = useMemo(() => 
    new THREE.SphereGeometry(size, 48, 48), [size]
  )

  useFrame(({ clock }) => {
    if (sphereRef.current) {
      const time = clock.getElapsedTime() * speed + timeOffset
      sphereRef.current.position.y = initialPosition.y + 
        Math.sin(time) * 0.2 * complexity +
        Math.cos(time * 0.7) * 0.1 * complexity
      
      sphereRef.current.position.x = initialPosition.x + 
        Math.cos(time * 0.5) * 0.1 * complexity
      
      sphereRef.current.rotation.x = Math.sin(time * 0.3) * 0.05
      sphereRef.current.rotation.y = Math.cos(time * 0.3) * 0.05
    }
  })

  return (
    <mesh ref={sphereRef} position={position} geometry={geometry}>
      <MeshDistortMaterial 
        color={color} 
        speed={3} 
        distort={distort} 
        transparent 
        opacity={0.7} 
        roughness={0.2}
        metalness={0.3}
      />
    </mesh>
  )
})

const Scene = memo(function Scene({ canvasWidth }: { canvasWidth: number }) {
  const { camera } = useThree()
  const cameraRef = useRef(camera)

  useEffect(() => {
    const cam = cameraRef.current as THREE.PerspectiveCamera
    cam.aspect = canvasWidth / window.innerHeight
    cam.position.z = canvasWidth < 768 ? 7 : 5
    cam.updateProjectionMatrix()
  }, [canvasWidth])

  return (
    <>
      <ambientLight intensity={0.7} color="#ff4400" />
      <pointLight 
        position={[10, 10, 10]} 
        intensity={1.2} 
        color="#ff5522"
      />
      <pointLight 
        position={[-10, -10, -10]} 
        intensity={0.5} 
        color="#ff3300" 
      />

      <FloatingSphere 
        position={[-2.5, 1, -2]} 
        size={0.6} 
        color="#ff8080" 
        speed={1} 
        complexity={1.2}
        distort={0.4} 
      />
      <FloatingSphere 
        position={[2.5, -1, -3]} 
        size={0.8} 
        color="#ff6666" 
        speed={1.2} 
        complexity={0.8}
        distort={0.3} 
      />
      <FloatingSphere 
        position={[3, 2, -3]} 
        size={0.8} 
        color="#ff6666" 
        speed={1.2} 
        complexity={0.8}
        distort={0.3} 
      />
      <FloatingSphere 
        position={[0, 2, -4]} 
        size={1.1} 
        color="#ff4d4d" 
        speed={0.8} 
        complexity={1.5}
        distort={0.5} 
      />
      
      <Environment preset="sunset" />
    </>
  )
})

export default function CreativeBackground() {
  const [canvasWidth, setCanvasWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  )
  const resizeTimeout = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleResize = () => {
      if (resizeTimeout.current) clearTimeout(resizeTimeout.current)
      resizeTimeout.current = setTimeout(() => {
        setCanvasWidth(window.innerWidth)
      }, 200)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      if (resizeTimeout.current) clearTimeout(resizeTimeout.current)
    }
  }, [])

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <Canvas 
        dpr={Math.min(window.devicePixelRatio, 2)}
        camera={{ 
          position: [0, 0, 5], 
          fov: canvasWidth < 768 ? 85 : 75 
        }}
        style={{ 
          width: '100%', 
          height: '100%',
          position: 'absolute' 
        }}
        gl={{
          powerPreference: "high-performance",
          antialias: false,
          alpha: true
        }}
      >
        <Scene canvasWidth={canvasWidth} />
      </Canvas>

      <div className="absolute inset-0 bg-gradient-to-b from-[#500000]/80 via-[#500000]/60 to-[#500000] opacity-90"></div>

      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 
                   rounded-full bg-gradient-to-r from-[#ff6666] to-[#ff3333] 
                   blur-3xl opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.3, 0.1],
          rotate: [0, 10, -10, 0]
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 md:w-64 md:h-64 
                   rounded-full bg-gradient-to-r from-[#ff4444] to-[#ff1111] 
                   blur-3xl opacity-10"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.2, 0.05],
          rotate: [-10, 10, -10]
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
      />
    </div>
  )
}