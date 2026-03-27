import { useRef, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Environment, View, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

export const Globe = () => {
    const meshRef = useRef<THREE.Mesh>(null!)

    useFrame((_state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.005
        }
    })

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <Sphere ref={meshRef} args={[2.5, 64, 64]}>
                <MeshDistortMaterial
                    color="#06b6d4"
                    speed={0.5}
                    distort={0.2}
                    radius={2.5}
                    emissive="#06b6d4"
                    emissiveIntensity={0.1}
                    transparent
                    opacity={0.3}
                />
            </Sphere>
            {/* Wireframe overlay */}
            <Sphere args={[2.51, 32, 32]}>
                <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.1} />
            </Sphere>
        </Float>
    )
}

export default function GlobeCanvas() {
    return (
        <div className="absolute inset-0 z-0 opacity-40">
            <View className="w-full h-full">
                <Suspense fallback={null}>
                    <ambientLight intensity={0.5} />
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <Globe />
                    <Environment preset="city" />
                </Suspense>
            </View>
        </div>
    )
}

