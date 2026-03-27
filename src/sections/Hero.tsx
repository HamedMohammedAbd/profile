import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { View, Environment, PerspectiveCamera, ContactShadows } from '@react-three/drei'
import { PhoneModel } from '../components/PhoneModel'
import { Download, Rocket } from 'lucide-react'
import { useTypewriter } from '../hooks/useTypewriter'

export default function Hero() {
    const typedTitle = useTypewriter([
        "Mobile Application Developer",
        "Flutter Specialist",
        "Cross-Platform Expert",
        "UI/UX Enthusiast"
    ])

    return (
        <section id="home" className="relative w-full h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 overflow-hidden">
            {/* Text Content */}
            <div className="w-full md:w-1/2 z-10 pt-20 md:pt-0">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-primary font-mono tracking-widest uppercase text-sm mb-4 block">
                        Welcome to my ecosystem
                    </span>
                    <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight min-h-[3.2em] md:min-h-[2.4em]">
                        I'm <span className="text-gradient">Hamed Abdelrahman</span> <br />
                        I build <span className="text-primary">{typedTitle}</span>
                        <span className="animate-pulse ml-1 inline-block w-1 h-8 md:h-12 bg-primary">|</span>
                    </h1>
                    <p className="text-slate-400 text-lg md:text-xl mt-6 max-w-lg leading-relaxed">
                        I am a mobile application developer specializing in building high-performance cross-platform apps using Flutter and modern technologies.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-10">
                        <a href="#projects" className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary/80 transition-all hover:scale-105 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                            View Projects <Rocket size={20} />
                        </a>
                        <button className="flex items-center gap-2 px-8 py-4 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-white/10 transition-all glass">
                            Download CV <Download size={20} />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* 3D Scene - View Port */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-full relative overflow-hidden">
                <View className="w-full h-full">
                    <Suspense fallback={null}>
                        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={1} color="#06b6d4" />
                        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#8b5cf6" />

                        <PhoneModel />

                        <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
                        <Environment preset="city" />
                    </Suspense>
                </View>

                {/* Floating UI Elements */}
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 right-1/4 glass p-4 rounded-xl border border-primary/20 hidden md:block z-20"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs text-white font-mono">Status: Available for hire</span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

