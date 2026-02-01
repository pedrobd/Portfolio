import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Monitor, Code, Cpu, Eye, Download, ShoppingCart, Terminal, GitBranch, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { templates } from './Templates';
import { experiments } from './Vibecoding';

const words = ['Vibecoding.', 'Design.', 'SEO.', 'Marketing.'];

const Home = () => {
    const [index, setIndex] = useState(0);
    const [posts, setPosts] = useState<any[]>([]);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        fetch('/blog/posts/manifest.json')
            .then(res => res.json())
            .then(data => setPosts(data.slice(0, 3)))
            .catch(err => console.error("Error loading manifest", err));
    }, []);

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
                        className="text-6xl md:text-8xl font-display font-bold leading-[1.1] max-w-4xl"
                    >
                        Crafting digital experiences through <br />
                        <div className="relative h-[1.3em] overflow-hidden -mt-2">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={words[index]}
                                    initial={{ y: '100%' }}
                                    animate={{ y: '0%' }}
                                    exit={{ y: '-100%' }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 150,
                                        damping: 20
                                    }}
                                    className="text-primary italic block py-1"
                                >
                                    {words[index]}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed"
                    >
                        <span className="text-white font-bold">Pedro Trindade</span> — Project Manager & SEO Manager at <span className="text-white">Lidl Portugal</span>.
                        A multidisciplinary professional bridging the gap between <span className="text-primary italic">Marketing Strategy</span>,
                        <span className="text-white">UX/UI Design</span>, and <span className="text-white">Technical SEO</span>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-wrap gap-4 mt-4"
                    >
                        <Link to="/templates" className="px-8 py-4 bg-primary text-background font-bold uppercase text-sm sharp-border hover:bg-white transition-all duration-300 flex items-center gap-2 group">
                            View Projects
                            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                        <Link to="/contact" className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold uppercase text-sm sharp-border hover:bg-white/5 transition-all duration-300">
                            Get in Touch
                        </Link>
                    </motion.div>

                    {/* Moved Stats / Focus Section */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full">
                        {[
                            { icon: Monitor, title: 'UI Architect', desc: 'Crafting pixel-perfect, accessible design systems that bridge the gap between design and engineering.' },
                            { icon: Code, title: 'Clean Systems', desc: 'Implementing maintainability as a first-class citizen using modern patterns and static typing.' },
                            { icon: Cpu, title: 'Creative Technicals', desc: 'Pushing the boundaries of web interactivity through custom animations and creative coding.' }
                        ].map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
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

            {/* Latest Templates Section */}
            <section className="flex flex-col gap-10">
                <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-2">
                        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Latest_Releases</div>
                        <h2 className="text-3xl font-bold">Featured Templates</h2>
                    </div>
                    <Link to="/templates" className="text-primary text-sm font-mono flex items-center gap-2 hover:underline">
                        EXPLORE_ALL <ArrowUpRight size={14} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {templates.slice(0, 2).map((template, i) => (
                        <motion.div
                            key={template.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group relative flex flex-col bg-white/[0.02] border border-white/10 hover:border-primary/40 transition-all duration-500 overflow-hidden"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={template.image}
                                    alt={template.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-background/40 group-hover:bg-transparent transition-all duration-500" />
                                <div className={`absolute top-4 left-4 px-3 py-1 text-[10px] uppercase font-bold tracking-widest ${template.badge === 'Free' ? 'bg-primary text-background' : 'bg-accent text-white'}`}>
                                    {template.badge}
                                </div>
                            </div>
                            <div className="p-8 flex flex-col gap-4">
                                <div>
                                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{template.category}</span>
                                    <h3 className="text-2xl font-bold mt-1 group-hover:text-primary transition-colors">{template.title}</h3>
                                </div>
                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-xl font-mono font-bold">{template.price}</span>
                                    <div className="flex gap-3">
                                        <a href={template.previewUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 border border-white/10 hover:bg-primary hover:text-background transition-all">
                                            <Eye size={20} />
                                        </a>
                                        <a href={template.downloadUrl} download className="p-3 bg-white/5 border border-white/10 hover:bg-primary hover:text-background transition-all">
                                            {template.badge === 'Premium' ? <ShoppingCart size={20} /> : <Download size={20} />}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Latest Vibecoding Section */}
            <section className="flex flex-col gap-10">
                <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-2">
                        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Research_Lab</div>
                        <h2 className="text-3xl font-bold">Vibecoding Experiments</h2>
                    </div>
                    <Link to="/vibecoding" className="text-primary text-sm font-mono flex items-center gap-2 hover:underline">
                        VIEW_REPOS <ArrowUpRight size={14} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {experiments.slice(0, 2).map((exp, i) => (
                        <motion.div
                            key={exp.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="flex flex-col gap-4 group"
                        >
                            <div className="glass border border-white/20 p-1 flex flex-col shadow-2xl overflow-hidden">
                                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
                                    <div className="flex gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                                    </div>
                                    <div className="text-[10px] font-mono text-zinc-500 flex items-center gap-2">
                                        <Terminal size={10} />
                                        {exp.title.toLowerCase().replace(/ /g, '_')}.js
                                    </div>
                                    <div />
                                </div>
                                <div className="p-6 bg-zinc-950 font-mono text-xs leading-relaxed overflow-x-auto min-h-[140px] flex flex-col justify-center">
                                    <pre className={`${exp.color} opacity-80 group-hover:opacity-100 transition-opacity`}>
                                        <code>{exp.code}</code>
                                    </pre>
                                </div>
                                <div className="p-4 bg-white/[0.02] flex items-center justify-between text-[10px] font-mono text-zinc-600">
                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-1"><GitBranch size={10} /> main</span>
                                        <span className="flex items-center gap-1"><Cpu size={10} /> v1.0</span>
                                    </div>
                                    <div className="flex gap-2">
                                        {exp.tags.slice(0, 2).map(tag => (
                                            <span key={tag} className="px-2 py-0.5 border border-white/10 text-zinc-500">#{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="px-2">
                                <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{exp.title}</h3>
                                <p className="text-sm text-zinc-500 leading-relaxed">{exp.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Latest Blog Posts Section */}
            <section className="flex flex-col gap-10">
                <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-2">
                        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Technical_Pulse</div>
                        <h2 className="text-3xl font-bold">Latest Insights</h2>
                    </div>
                    <Link to="/blog" className="text-primary text-sm font-mono flex items-center gap-2 hover:underline">
                        READ_BLOG <ArrowUpRight size={14} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <Link
                            to={`/blog/${post.slug}`}
                            key={post.slug}
                            className="group cursor-pointer rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 flex flex-col overflow-hidden"
                        >
                            {post.image && (
                                <div className="aspect-video w-full overflow-hidden border-b border-white/10">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                                    />
                                </div>
                            )}
                            <div className="p-6">
                                <div className="flex items-center gap-2 text-[10px] text-primary font-mono mb-3 uppercase tracking-widest">
                                    <Calendar className="w-3 h-3" /> {post.date}
                                </div>
                                <h3 className="text-lg font-bold leading-tight group-hover:text-white transition-colors line-clamp-2">
                                    {post.title}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>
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
