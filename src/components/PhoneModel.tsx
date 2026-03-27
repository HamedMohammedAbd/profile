import { useRef, useState, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Float, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { projects } from '../data/projects'

export const PhoneModel = () => {
    const meshRef = useRef<THREE.Mesh>(null!)
    
    // Extract all screenshots from projects
    const allScreenshots = useMemo(() => {
        let imgs: string[] = [];
        projects.forEach(p => {
            if (p.screenshots) {
                imgs = [...imgs, ...p.screenshots];
            } else if (p.image) {
                imgs.push(p.image);
            }
        });
        
        // ensure unique images and fallback if empty
        const uniqueImgs = [...new Set(imgs)];
        if (uniqueImgs.length === 0) return ["https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"];
        return uniqueImgs;
    }, []);

    // Preload textures
    const textures = useTexture(allScreenshots);
    // Ensure textures is always an array
    const textureArray = Array.isArray(textures) ? textures : [textures];

    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        if (textureArray.length <= 1) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % textureArray.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [textureArray])

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        meshRef.current.rotation.y = Math.sin(t / 2) * 0.2
        meshRef.current.position.y = Math.sin(t / 1.5) * 0.1
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={meshRef}>
                {/* Phone Body */}
                <RoundedBox args={[2, 4, 0.2]} radius={0.15} smoothness={4}>
                    <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
                </RoundedBox>

                {/* Screen */}
                <mesh position={[0, 0, 0.11]}>
                    <planeGeometry args={[1.8, 3.8]} />
                    <meshStandardMaterial
                        map={textureArray[activeIndex]}
                        emissive="#ffffff"
                        emissiveMap={textureArray[activeIndex]}
                        emissiveIntensity={0.2}
                        metalness={0.5}
                        roughness={0.1}
                    />
                </mesh>

                {/* Bezel Glow */}
                <RoundedBox args={[2.05, 4.05, 0.1]} radius={0.18} smoothness={4} position={[0, 0, 0]}>
                    <meshBasicMaterial color="#06b6d4" transparent opacity={0.1} />
                </RoundedBox>

                {/* Decorative elements */}
                <mesh position={[0, 1.7, 0.12]}>
                    <capsuleGeometry args={[0.05, 0.2, 4, 8]} />
                    <meshStandardMaterial color="#1e293b" />
                </mesh>
            </group>
        </Float>
    )
}
