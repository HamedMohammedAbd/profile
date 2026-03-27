import { motion } from 'framer-motion'

export default function GitHubActivity() {
    // Mocking the contribution graph data
    const weeks = Array.from({ length: 50 }, () =>
        Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
    )

    return (
        <section className="py-20 px-6 md:px-20">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="glass p-10 rounded-[3rem] border border-white/5"
                >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-2">Coding <span className="text-gradient">Activity</span></h2>
                            <p className="text-slate-500 font-mono text-sm">GITHUB.COM/DEVELOPER_ENV</p>
                        </div>
                        <div className="flex gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                            <span>Less</span>
                            <div className="flex gap-1">
                                <div className="w-3 h-3 rounded-sm bg-white/5" />
                                <div className="w-3 h-3 rounded-sm bg-primary/20" />
                                <div className="w-3 h-3 rounded-sm bg-primary/40" />
                                <div className="w-3 h-3 rounded-sm bg-primary/60" />
                                <div className="w-3 h-3 rounded-sm bg-primary" />
                            </div>
                            <span>More</span>
                        </div>
                    </div>

                    <div className="overflow-x-auto pb-4 custom-scrollbar">
                        <div className="flex gap-1 h-32 items-end">
                            {weeks.map((week, i) => (
                                <div key={i} className="flex flex-col gap-1">
                                    {week.map((level, j) => (
                                        <motion.div
                                            key={j}
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            transition={{ delay: (i * 7 + j) * 0.001 }}
                                            className={`w-3 h-3 rounded-sm ${level === 0 ? 'bg-white/5' :
                                                    level === 1 ? 'bg-primary/20' :
                                                        level === 2 ? 'bg-primary/40' :
                                                            level === 3 ? 'bg-primary/60' :
                                                                'bg-primary'
                                                }`}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-10">
                        {[
                            { label: "Total Contributions", value: "2,483" },
                            { label: "Longest Streak", value: "45 Days" },
                            { label: "Current Streak", value: "12 Days" },
                            { label: "Top Language", value: "Dart (Flutter)" },
                        ].map((stat, i) => (
                            <div key={i}>
                                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">{stat.label}</div>
                                <div className="text-2xl font-bold text-white">{stat.value}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
