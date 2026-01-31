import { motion } from 'framer-motion';
import { Layers, Zap, Palette, Wand2, Database } from 'lucide-react';

const competenceGroups = [
    {
        category: "Design Architecture",
        icon: Palette,
        skills: [
            { name: "UX/UI Design", level: "Senior", tools: "Figma, Adobe InDesign" },
            { name: "Visual Design", level: "Expert", tools: "Photoshop, Adobe CC" },
            { name: "Responsive Web Design", level: "Expert", tools: "Fluid Layouts, Grid" },
            { name: "Graphic Design", level: "Expert", tools: "Branding, Typography" }
        ]
    },
    {
        category: "Creative Technicals",
        icon: Wand2,
        skills: [
            { name: "Digital Animation", level: "Advanced", tools: "After Effects, Lottie" },
            { name: "Motion Design", level: "Advanced", tools: "Frame-based, Smooth physics" },
            { name: "Procreate Art", level: "Creative", tools: "Illustration, Sketching" }
        ]
    },
    {
        category: "No-Code & Automation",
        icon: Database,
        skills: [
            { name: "Airtable", level: "Architect", tools: "Database Design, Automations" },
            { name: "Zapier", level: "Advanced", tools: "Workflow Integration" },
            { name: "Glide / Softr", level: "Prototyping", tools: "Rapid App Building" }
        ]
    }
];

const Competencies = () => {
    return (
        <div className="flex flex-col gap-16">
            <header className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-2 text-primary font-mono text-sm">
                    <Layers size={16} />
                    SKILL_MANIFESTO
                </div>
                <h1 className="text-5xl font-display font-bold italic">Mastering the <br /><span className="text-white not-italic">Technical Craft.</span></h1>
                <p className="text-zinc-400">
                    A deep dive into my professional competencies, ranging from strategic design
                    to advanced technical implementation and no-code architecture.
                </p>
            </header>

            <div className="flex flex-col gap-20">
                {competenceGroups.map((group) => (
                    <section key={group.category} className="flex flex-col gap-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/5 border border-white/10 text-primary">
                                <group.icon size={20} />
                            </div>
                            <h2 className="text-2xl font-bold tracking-tight">{group.category}</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {group.skills.map((skill, i) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="p-6 glass border border-white/10 hover:border-primary/30 transition-all duration-300 group"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{skill.name}</h3>
                                        <span className="text-[10px] font-mono px-2 py-1 bg-white/5 border border-white/10 text-zinc-500 uppercase tracking-widest">{skill.level}</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[10px] font-mono text-zinc-600 uppercase">Core_Tools</span>
                                        <p className="text-sm text-zinc-400">{skill.tools}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            {/* Professional Experience Section */}
            <section className="flex flex-col gap-12 mt-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/5 border border-white/10 text-primary">
                        <Zap size={20} />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight">Professional History</h2>
                </div>

                <div className="flex flex-col border-l border-white/10 ml-5 gap-16">
                    {[
                        {
                            role: "Project Manager / SEO Manager",
                            company: "Lidl Portugal",
                            period: "Jul 2019 — Present",
                            desc: "Digital Strategy, Technical SEO, and Creative Leadership for Marketing Lidl.",
                            skills: "UI Design, SEO, Motion, PM"
                        },
                        {
                            role: "UX/UI Designer",
                            company: "Freelance",
                            period: "Apr 2019 — Jul 2019",
                            desc: "Independent creative consultation for digital products.",
                            skills: "UX/UI, Visual Strategy"
                        },
                        {
                            role: "UX/UI Designer Consultant",
                            company: "Altice Portugal",
                            period: "Nov 2018 — Apr 2019",
                            desc: "High-scale experience design for telecommunications.",
                            skills: "Responsive Web, Experience Design"
                        },
                        {
                            role: "Senior Creative Designer",
                            company: "Xposition Consulting",
                            period: "Nov 2017 — Aug 2018",
                            desc: "Visual storytelling and advanced creative technicals.",
                            skills: "Procreate, Graphic Design"
                        },
                        {
                            role: "Webdesigner / Shareholder",
                            company: "Weezzi",
                            period: "Nov 2005 — 2017",
                            desc: "Long-term shareholder and lead technical designer.",
                            skills: "Entrepreneurship, Lead Web Design"
                        },
                        {
                            role: "Multimedia Designer",
                            company: "Cofina Media",
                            period: "Jun 2005 — Jul 2009",
                            desc: "Media-focused digital design and creative engine.",
                            skills: "After Effects, Media Tech"
                        }
                    ].map((exp, i) => (
                        <motion.div
                            key={exp.company + exp.period}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="relative pl-12"
                        >
                            <div className="absolute left-[-6px] top-2 w-[11px] h-[11px] bg-primary border-2 border-background rounded-full" />
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <h3 className="text-xl font-bold">{exp.role}</h3>
                                    <span className="text-[10px] font-mono text-zinc-500 bg-white/5 border border-white/10 px-2 py-1 uppercase tracking-widest">{exp.period}</span>
                                </div>
                                <div className="text-primary text-sm font-medium">{exp.company}</div>
                                <p className="text-sm text-zinc-500 leading-relaxed max-w-2xl">{exp.desc}</p>
                                <div className="text-[10px] font-mono text-zinc-600 mt-2">TECHNICAL_CORE: {exp.skills}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Philosophy Callout */}
            <section className="mt-10 p-12 border border-primary/20 bg-primary/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                    <Zap size={160} className="text-primary" />
                </div>
                <div className="relative z-10 flex flex-col gap-4 max-w-xl">
                    <h2 className="text-3xl font-display font-bold italic">Designed for Impact.</h2>
                    <p className="text-zinc-400 leading-relaxed">
                        Every skill in this list is combined to create a unique approach to digital products:
                        Speed of execution, depth of strategy, and excellence in aesthetic detail.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Competencies;
