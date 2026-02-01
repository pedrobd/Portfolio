import { motion } from 'framer-motion';
import { Terminal, Zap, Cpu, GitBranch } from 'lucide-react';

export const experiments = [
    {
        title: 'Reactive Shader Flux',
        desc: 'Real-time GLSL shader manipulation through React state hooks.',
        tags: ['WebGL', 'GLSL', 'Hooks'],
        code: 'void main() {\n  vec2 uv = gl_FragCoord.xy/u_res;\n  gl_FragColor = vec4(uv.x, uv.y, 0.5, 1.0);\n}',
        color: 'text-green-400'
    },
    {
        title: 'Atomic State Manager',
        desc: 'Lightweight proxy-based state management with zero boilerplate.',
        tags: ['JS', 'Proxy', 'Perf'],
        code: 'const state = proxy({\n  count: 0,\n  inc: () => state.count++\n});',
        color: 'text-blue-400'
    },
    {
        title: 'Fluid Grid Engine',
        desc: 'CSS Grid algorithm that adapts to container width without media queries.',
        tags: ['CSS', 'Algorithm', 'Layout'],
        code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(\n    auto-fit, minmax(var(--min), 1fr)\n  );\n}',
        color: 'text-purple-400'
    },
    {
        title: 'Vibe Transition System',
        desc: 'Configurable page transition engine for multi-layered SPAs.',
        tags: ['Framer', 'React', 'UX'],
        code: '<motion.div\n  initial={{ opacity: 0 }}\n  animate={{ opacity: 1 }}\n  exit={{ opacity: 0 }}\n/>',
        color: 'text-amber-400'
    }
];

const Vibecoding = () => {
    return (
        <div className="flex flex-col gap-16">
            <header className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-2 text-primary font-mono text-sm">
                    <Zap size={16} />
                    EXPERIMENT_LAB
                </div>
                <h1 className="text-5xl font-display font-bold">Vibecoding Repo</h1>
                <p className="text-zinc-400">
                    A digital gallery of experiments, visual research, and rapid technical prototypes
                    focussing on the "vibe" and technical efficiency.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {experiments.map((exp, i) => (
                    <motion.div
                        key={exp.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="flex flex-col gap-4"
                    >
                        {/* Window Container */}
                        <div className="glass border border-white/20 p-1 flex flex-col shadow-2xl overflow-hidden group">
                            {/* Toolbar */}
                            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5">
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

                            {/* Code Area */}
                            <div className="p-6 bg-zinc-950 font-mono text-xs leading-relaxed overflow-x-auto min-h-[160px] flex flex-col justify-center">
                                <pre className={`${exp.color} opacity-80 group-hover:opacity-100 transition-opacity`}>
                                    <code>{exp.code}</code>
                                </pre>
                            </div>

                            {/* Bottom Info */}
                            <div className="p-4 bg-white/[0.02] flex items-center justify-between text-[10px] font-mono text-zinc-600">
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1"><GitBranch size={10} /> main</span>
                                    <span className="flex items-center gap-1"><Cpu size={10} /> v1.0</span>
                                </div>
                                <div className="flex gap-2">
                                    {exp.tags.map(tag => (
                                        <span key={tag} className="px-2 py-0.5 border border-white/10 text-zinc-500">#{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Title & Desc */}
                        <div className="px-2">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{exp.title}</h3>
                            <p className="text-sm text-zinc-500 leading-relaxed">{exp.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Vibe Stack Section */}
            <section className="mt-32 flex flex-col gap-10">
                <div className="flex flex-col gap-2">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Flow_Stack</div>
                    <h2 className="text-3xl font-bold">The Vibe Stack</h2>
                </div>

                <div className="flex flex-wrap gap-4">
                    {[
                        { name: 'Lovable', color: 'border-primary/30', icon: '❤️' },
                        { name: 'Antigravity', color: 'border-primary/50', icon: '🛸' },
                        { name: 'Stitch', color: 'border-white/20', icon: '🧵' },
                        { name: 'v0', color: 'border-accent/30', icon: '▲' },
                        { name: 'Bolt', color: 'border-amber-500/30', icon: '⚡' },
                        { name: 'Replit', color: 'border-white/20', icon: '🌀' },
                        { name: 'Claude Code', color: 'border-white/20', icon: '🧠' },
                    ].map((tool, i) => (
                        <motion.div
                            key={tool.name}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                            className={`px-6 py-4 border ${tool.color} glass flex items-center gap-4 group cursor-default shadow-xl`}
                        >
                            <span className="font-mono text-xs opacity-50 group-hover:opacity-100 transition-opacity">{tool.icon}</span>
                            <span className="text-sm font-bold tracking-tight">{tool.name}</span>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Vibecoding;
