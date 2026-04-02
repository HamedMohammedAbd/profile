import { motion } from 'framer-motion'
import { ShieldCheck, Cpu, Globe } from 'lucide-react'

export default function About() {
    return (
        <section id="about" className="relative w-full min-h-screen py-20 px-6 md:px-20 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Forging the <span className="text-gradient">Future</span> of Mobile
                    </h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Bio Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="glass p-8 rounded-3xl border border-white/5 relative group overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all rounded-full" />

                            <div className="mb-6 flex items-center justify-between">
                                <span className="text-xs font-mono text-primary uppercase tracking-widest">Biography / السيرة الذاتية</span>
                                <Globe className="text-primary/50" size={20} />
                            </div>

                            <div className="space-y-6">
                                <p className="text-xl md:text-2xl font-bold text-white text-right leading-relaxed" dir="rtl">
                                    أنا خريج هندسة أنظمة حاسوب ومطور تطبيقات موبايل متخصص في بناء تطبيقات عالية الأداء باستخدام Flutter والتقنيات الحديثة، وأسعى دائماً لبناء تجارب مستخدم استثنائية.
                                </p>

                                <div className="w-full h-px bg-white/10" />

                                <p className="text-lg text-slate-400 leading-relaxed italic">
                                    "I am a Computer System Engineering graduate and mobile application developer specializing in building high-performance cross-platform apps using Flutter and modern technologies."
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center">
                                <div className="p-3 bg-primary/10 rounded-xl mb-4">
                                    <Cpu className="text-primary" size={24} />
                                </div>
                                <h3 className="text-white font-bold mb-1">Architecture</h3>
                                <p className="text-xs text-slate-500">Clean Code & Scalable Systems</p>
                            </div>
                            <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center">
                                <div className="p-3 bg-secondary/10 rounded-xl mb-4">
                                    <ShieldCheck className="text-secondary" size={24} />
                                </div>
                                <h3 className="text-white font-bold mb-1">Performance</h3>
                                <p className="text-xs text-slate-500">60FPS Smooth Experiences</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Interactive Card/Graphic Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="aspect-square glass rounded-full flex items-center justify-center p-8 border border-white/10 relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl" />

                            {/* Spinning Ring */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-4 border-2 border-dashed border-primary/20 rounded-full"
                            />

                            <div className="relative text-center">
                                <div className="text-6xl font-black text-white mb-2">5+</div>
                                <div className="text-primary font-mono text-sm tracking-widest uppercase">Years Experience</div>
                            </div>

                            {/* Floating Accents */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="absolute -top-4 -left-4 glass p-4 rounded-xl border border-white/10"
                            >
                                <div className="text-xs text-white">Flutter Specialist</div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 20, 0] }}
                                transition={{ duration: 6, repeat: Infinity }}
                                className="absolute -bottom-4 -right-4 glass p-4 rounded-xl border border-white/10"
                            >
                                <div className="text-xs text-secondary">Cross-Platform UX</div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
