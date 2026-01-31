import { motion } from 'framer-motion';
import { ArrowUpRight, Monitor, Code, Cpu } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col gap-24">
            {/* Hero Section */}
            <section className="relative pt-10">
                <div className="flex flex-col items-start gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 px-3 py-1 bg-white/5 border border-white/10 text-primary text-xs font-mono uppercase tracking-widest"
                    >
                        <span className="w-2 h-2 bg-primary animate-pulse" />
                        System_Initialized: v2.0.26
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-6xl md:text-8xl font-display font-bold leading-[1] max-w-4xl"
                    >
                        Crafting digital experiences through <span className="text-primary italic">Vibecoding.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed"
                    >
                        Project Manager & SEO Manager at <span className="text-white">Lidl Portugal</span>.
                        A multidisciplinary professional bridging the gap between <span className="text-primary italic">Marketing Strategy</span>,
                        <span className="text-white">UX/UI Design</span>, and <span className="text-white">Technical SEO</span>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-wrap gap-4 mt-4"
                    >
                        <button className="px-8 py-4 bg-primary text-background font-bold uppercase text-sm sharp-border hover:bg-white transition-all duration-300 flex items-center gap-2 group">
                            View Projects
                            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                        <button className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold uppercase text-sm sharp-border hover:bg-white/5 transition-all duration-300">
                            Get in Touch
                        </button>
                    </motion.div>
                </div>

                {/* Floating Technical Elements */}
                <div className="absolute top-0 right-0 hidden lg:flex flex-col gap-6 text-[10px] font-mono text-zinc-600 opacity-40">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-[1px] bg-zinc-800" />
                        <span>01 // REACT_ENGINE</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-[1px] bg-zinc-800" />
                        <span>02 // TAILWIND_FLUX</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-[1px] bg-zinc-800" />
                        <span>03 // TYPESCRIPT_CORE</span>
                    </div>
                </div>
            </section>

            {/* Stats / Focus Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: Monitor, title: 'UI Architect', desc: 'Crafting pixel-perfect, accessible design systems that bridge the gap between design and engineering.' },
                    { icon: Code, title: 'Clean Systems', desc: 'Implementing maintainability as a first-class citizen using modern patterns and static typing.' },
                    { icon: Cpu, title: 'Creative Technicals', desc: 'Pushing the boundaries of web interactivity through custom animations and creative coding.' }
                ].map((item, i) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 + (i * 0.1) }}
                        className="p-8 border border-white/10 bg-white/[0.02] flex flex-col gap-4 relative group"
                    >
                        <div className="absolute top-0 left-0 w-8 h-[1px] bg-primary/40 group-hover:w-full transition-all duration-500" />
                        <div className="p-3 bg-white/5 border border-white/10 w-fit">
                            <item.icon size={24} className="text-primary" />
                        </div>
                        <h3 className="text-xl font-bold">{item.title}</h3>
                        <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </section>

            {/* Testimonials Section */}
            <section className="flex flex-col gap-12">
                <div className="flex flex-col gap-2">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Feedback_Loop</div>
                    <h2 className="text-3xl font-bold">Built with Speed, Designed for Impact</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        {
                            name: "Ana Silva",
                            role: "CTO at TechFlow",
                            text: "Pedro transformed our vision into a high-performance reality. The attention to technical detail is unmatched.",
                            stars: 5
                        },
                        {
                            name: "João Pereira",
                            role: "Founder of CreativeLab",
                            text: "The 'vibecoding' approach is real. We got a production-ready prototype in days, and it looks stunning.",
                            stars: 5
                        }
                    ].map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="p-10 glass border border-white/10 flex flex-col gap-6 relative"
                        >
                            <div className="text-primary opacity-20 absolute top-6 right-8 text-6xl font-serif">"</div>
                            <p className="text-zinc-400 italic leading-relaxed z-10">
                                {t.text}
                            </p>
                            <div className="flex flex-col gap-1 mt-auto">
                                <span className="font-bold text-white">{t.name}</span>
                                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{t.role}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mt-12" />
            </section>
        </div>
    );
};

export default Home;
