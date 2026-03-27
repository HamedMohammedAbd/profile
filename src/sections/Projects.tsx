import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ArrowRight } from 'lucide-react'

import { projects } from '../data/projects';

export const ProjectCard = ({ project, index, onOpenCaseStudy }: any) => {
    const cardRef = useRef<HTMLDivElement>(null)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)
    const images = project.screenshots || [project.image]

    useEffect(() => {
        if (images.length <= 1) return

        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length)
        }, 2000)

        return () => clearInterval(timer)
    }, [images])

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative glass rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-primary/40 transition-all duration-500 shadow-2xl"
        >
            <div 
                className="aspect-[16/10] overflow-hidden relative bg-slate-900 cursor-pointer"
                onClick={() => onOpenCaseStudy(project)}
            >
                <AnimatePresence mode="wait">
                    <motion.img
                        key={images[currentImageIndex]}
                        src={images[currentImageIndex]}
                        alt={project.title}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e: any) => {
                            e.target.src = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
                        }}
                    />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/20 to-transparent opacity-80" />

                {/* Slideshow Progress Dots */}
                {images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {images.map((_: any, i: number) => (
                            <div 
                                key={i} 
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === currentImageIndex ? 'bg-primary w-4' : 'bg-white/30'}`}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="p-10">
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t: string) => (
                        <span key={t} className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-white/5 text-primary border border-white/10 uppercase tracking-tighter">
                            {t}
                        </span>
                    ))}
                </div>

                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                    {project.description}
                </p>

                <div className="flex items-center gap-6">
                    {project.github !== "#" && (
                        <a href={project.github} className="text-slate-500 hover:text-white transition-all hover:scale-110">
                            <Github size={22} />
                        </a>
                    )}
                    <a href={project.live} className="text-slate-500 hover:text-white transition-all hover:scale-110">
                        <ExternalLink size={22} />
                    </a>
                </div>
            </div>
        </motion.div>
    )
}

export default function Projects({ onOpenCaseStudy }: any) {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

    return (
        <section id="projects" ref={containerRef} className="relative w-full py-32 px-6 md:px-20 overflow-hidden">
            <motion.div style={{ opacity }} className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block"
                        >
                            Recent Productions
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-8xl font-black text-white mb-6 leading-[0.9]"
                        >
                            Digital <br /> <span className="text-gradient">Innovations</span>
                        </motion.h2>
                    </div>
                    <motion.button
                        whileHover={{ x: 10 }}
                        className="group flex items-center gap-4 text-white font-bold bg-white/5 px-8 py-4 rounded-full border border-white/10 hover:border-primary/50 transition-all"
                    >
                        EXPLORE ARCHIVE <ArrowRight size={20} className="text-primary group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, idx) => (
                        <ProjectCard key={project.title} project={project} index={idx} onOpenCaseStudy={onOpenCaseStudy} />
                    ))}
                </div>
            </motion.div>
        </section>
    )
}
