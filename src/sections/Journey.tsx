import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react'

const milestones = [
    {
        type: "work",
        title: "Senior Mobile Developer",
        org: "TechGiant Systems",
        date: "2023 - Present",
        desc: "Architecting high-performance Flutter applications for enterprise clients. Improved app startup time by 40%.",
        icon: <Briefcase size={20} />
    },
    {
        type: "work",
        title: "Mobile App Developer",
        org: "InnovateApp Studio",
        date: "2021 - 2023",
        desc: "Led the development of 5+ cross-platform apps. Integrated complex Web3 and IoT features.",
        icon: <Briefcase size={20} />
    },
    {
        type: "award",
        title: "Best UX/UI Award",
        org: "Global Dev Summit",
        date: "2022",
        desc: "Recognized for exceptional interface design in the 'HealthTech' category.",
        icon: <Award size={20} />
    },
    {
        type: "education",
        title: "Computer System Engineering",
        org: "University Graduate",
        date: "2018 - 2022",
        desc: "Specialized in Computer Systems, Software Engineering, and Hardware-Software Integration.",
        icon: <GraduationCap size={20} />
    }
]

export default function Journey() {
    return (
        <section className="relative py-20 px-6 md:px-20 overflow-hidden">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        My <span className="text-gradient">Evolution</span>
                    </h2>
                    <p className="text-slate-400">A timeline of professional milestones and achievements.</p>
                </motion.div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

                    <div className="space-y-12">
                        {milestones.map((ms, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className={`relative flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Content */}
                                <div className={`w-full md:w-1/2 flex ${idx % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                                    <div className="glass p-8 rounded-3xl border border-white/5 hover:border-primary/20 transition-all w-full max-w-md">
                                        <div className="flex items-center gap-3 text-primary mb-2">
                                            <Calendar size={16} />
                                            <span className="text-xs font-mono font-bold tracking-widest">{ms.date}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-1">{ms.title}</h3>
                                        <p className="text-primary/70 text-sm font-medium mb-3">{ms.org}</p>
                                        <p className="text-slate-400 text-sm leading-relaxed">{ms.desc}</p>
                                    </div>
                                </div>

                                {/* Central Icon */}
                                <div className="absolute left-[-16px] md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-darker border-4 border-primary z-10 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                                    {ms.icon}
                                </div>

                                {/* Empty spacer for grid alignment on desktop */}
                                <div className="hidden md:block md:w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
