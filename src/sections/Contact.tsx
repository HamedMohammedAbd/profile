import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin, Phone } from 'lucide-react'
import GlobeCanvas from '../components/Globe'

export default function Contact() {
    return (
        <section id="contact" className="relative py-20 px-6 md:px-20 overflow-hidden">
            <GlobeCanvas />
            <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center w-full"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-8">
                        Let's <span className="text-gradient">Connect.</span>
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed mb-16 max-w-2xl">
                        Available for freelance opportunities and full-time positions. Let's build something revolutionary together.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-16 max-w-4xl text-left">
                        {[
                            { 
                                icon: <Mail size={24} />, 
                                label: "Email", 
                                value: "abdhamed2222@gmail.com",
                                href: "mailto:abdhamed2222@gmail.com"
                            },
                            { 
                                icon: <Phone size={24} />, 
                                label: "WhatsApp", 
                                value: "+972 59 244 2673",
                                href: "https://wa.me/972592442673"
                            },
                            { 
                                icon: <MapPin size={24} />, 
                                label: "Location", 
                                value: "Gaza City" 
                            },
                        ].map((item, idx) => {
                            return item.href ? (
                                <a 
                                    key={idx} 
                                    href={item.href} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="flex flex-col items-center text-center gap-4 group cursor-pointer hover:scale-[1.05] transition-transform glass p-8 rounded-3xl border border-white/5 hover:border-primary/30 w-full"
                                >
                                    <div className="p-5 bg-white/5 rounded-2xl text-primary border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all">
                                        {item.icon}
                                    </div>
                                    <div className="flex flex-col mt-2">
                                        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-1">{item.label}</span>
                                        <span className="text-white font-bold text-lg">{item.value}</span>
                                    </div>
                                </a>
                            ) : (
                                <div 
                                    key={idx} 
                                    className="flex flex-col items-center text-center gap-4 group glass p-8 rounded-3xl border border-white/5 w-full"
                                >
                                    <div className="p-5 bg-white/5 rounded-2xl text-primary border border-white/10 transition-all">
                                        {item.icon}
                                    </div>
                                    <div className="flex flex-col mt-2">
                                        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-1">{item.label}</span>
                                        <span className="text-white font-bold text-lg">{item.value}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex gap-6 justify-center">
                        <motion.a
                            href="https://github.com/HamedMohammedAbd"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            className="p-4 glass rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all"
                        >
                            <Github size={24} />
                        </motion.a>
                        <motion.a
                            href="https://www.linkedin.com/in/hamed-abd-alrahman-46280520a"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            className="p-4 glass rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all"
                        >
                            <Linkedin size={24} />
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
