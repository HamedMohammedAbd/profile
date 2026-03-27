import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2 } from 'lucide-react'

export default function CaseStudyModal({ project, isOpen, onClose }: any) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null)

    if (!project) return null

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-darker/90 backdrop-blur-xl"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-5xl h-[90vh] glass rounded-[3rem] border border-white/10 overflow-hidden flex flex-col md:flex-row"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all transition-transform hover:rotate-90"
                        >
                            <X size={24} />
                        </button>

                        {/* Visual Side */}
                        <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden bg-slate-900">
                            <img src={project.image || "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"} alt={project.title} className="w-full h-full object-cover opacity-60" />
                            <div className="absolute inset-0 bg-gradient-to-r from-darker to-transparent" />
                            <div className="absolute bottom-12 left-12">
                                <h2 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">{project.title}</h2>
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="w-full md:w-1/2 h-1/2 md:h-full overflow-y-auto p-12 custom-scrollbar bg-darker/50">
                            <div className="space-y-12">
                                <div>
                                    <h3 className="text-primary font-mono text-xs uppercase tracking-widest mb-4">Project Overview</h3>
                                    <p className="text-slate-300 text-lg leading-relaxed">{project.description} This solution focuses on performance, scalability, and exceptional user experience across all devices.</p>
                                </div>

                                <div>
                                    <h3 className="text-primary font-mono text-xs uppercase tracking-widest mb-4">Core Challenges</h3>
                                    <div className="space-y-4">
                                        {[
                                            "Optimizing real-time data synchronization with minimal latency.",
                                            "Achieving a consistent 60FPS UI across low-end mobile hardware.",
                                            "Implementing complex state management for offline-first capabilities."
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-start gap-3">
                                                <CheckCircle2 size={18} className="text-primary mt-1 shrink-0" />
                                                <span className="text-slate-400 text-sm">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {project.screenshots && (
                                    <div>
                                        <h3 className="text-primary font-mono text-xs uppercase tracking-widest mb-4">Project Screenshots</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {project.screenshots.map((src: string, i: number) => (
                                                <div 
                                                    key={i} 
                                                    className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 glass shadow-2xl cursor-pointer hover:border-primary/50 transition-colors"
                                                    onClick={() => setSelectedImage(src)}
                                                >
                                                    <img 
                                                        src={src} 
                                                        alt={`Screenshot ${i + 1}`} 
                                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                                                        onError={(e: any) => {
                                                            e.target.src = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Lightbox / Full-screen Image View */}
            <AnimatePresence>
                {selectedImage && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-20">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-darker/95 backdrop-blur-2xl"
                            onClick={() => setSelectedImage(null)}
                        />
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-10 right-10 z-[210] p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all hover:rotate-90"
                        >
                            <X size={32} />
                        </button>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="relative w-full h-full flex items-center justify-center rounded-[3rem] overflow-hidden"
                            onClick={() => setSelectedImage(null)}
                        >
                            <img 
                                src={selectedImage} 
                                alt="Full Screen View" 
                                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl shadow-black/50"
                                onError={(e: any) => {
                                    e.target.src = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
                                }}
                            />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AnimatePresence>
    )
}
