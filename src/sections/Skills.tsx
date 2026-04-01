import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { View, Float, Text, Sphere, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei'

const skills = [
    { name: 'Flutter', color: '#0284c7', position: [-2, 1, 0] },
    { name: 'React', color: '#61dafb', position: [2, 1.5, -1] },
    { name: 'Firebase', color: '#f59e0b', position: [-1.5, -1, 1] },
    { name: 'Dart', color: '#0ea5e9', position: [1.5, -1.2, 0] },
    { name: 'UI/UX', color: '#8b5cf6', position: [0, 2, -0.5] },
    { name: 'Git', color: '#f43f5e', position: [0, -2, -1] },
    { name: 'GenAI', color: '#10b981', position: [0, 0, 1.5] },
]

export const SkillOrb = ({ name, color, position }: any) => {
    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <group position={position}>
                <Sphere args={[0.4, 32, 32]}>
                    <MeshDistortMaterial
                        color={color}
                        speed={4}
                        distort={0.3}
                        radius={0.4}
                    />
                </Sphere>
                <Text
                    position={[0, -0.7, 0]}
                    fontSize={0.25}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                >
                    {name}
                </Text>
            </group>
        </Float>
    )
}

export default function Skills() {
    return (
        <section id="skills" className="relative w-full min-h-screen py-20 px-6 md:px-20 overflow-hidden">
            <div className="max-w-7xl mx-auto h-full flex flex-col md:flex-row items-center">
                {/* Left Side: Content */}
                <div className="w-full md:w-1/3 mb-12 md:mb-0 z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                            Core <span className="text-gradient">Arsenal</span>
                        </h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8">
                            A carefully curated stack of technologies I use to build scalable, high-performance applications and modern designs.
                        </p>
                        <div className="space-y-4">
                            {['Cross-Platform Mastery', 'High-Performance UI', 'Cloud Integration', 'AI-Assisted Development'].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    <span className="text-slate-300 font-mono text-sm">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 p-5 glass rounded-2xl border border-primary/20 bg-primary/5 flex items-start gap-4">
                            <div className="mt-1">
                                <span className="flex h-3 w-3 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-sm tracking-wide uppercase font-mono">Certified</h3>
                                <p className="text-slate-300 text-sm mt-1">Google Prompt Engineering</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: 3D Scene - View Port */}
                <div className="w-full md:w-2/3 h-[60vh] md:h-[80vh] relative">
                    <View className="w-full h-full">
                        <Suspense fallback={null}>
                            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                            <ambientLight intensity={0.5} />
                            <pointLight position={[10, 10, 10]} intensity={1} />
                            <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#06b6d4" />

                            {skills.map((skill) => (
                                <SkillOrb key={skill.name} {...skill} />
                            ))}
                        </Suspense>
                    </View>
                </div>
            </div>
        </section>
    )
}
