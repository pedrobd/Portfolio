import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="flex flex-col gap-10">
                <header className="flex flex-col gap-4">
                    <h1 className="text-5xl font-display font-bold">Let's craft <br /><span className="text-primary italic">something together.</span></h1>
                    <p className="text-zinc-400 max-w-md">
                        I'm always open to new projects, creative technical challenges, or just a
                        high-level chat about frontend architecture and "vibes".
                    </p>
                </header>

                <div className="flex flex-col gap-6">
                    <a href="mailto:pedro@example.com" className="flex items-center gap-4 group">
                        <div className="p-4 bg-white/5 border border-white/10 text-primary group-hover:bg-primary group-hover:text-background transition-all">
                            <Mail size={24} />
                        </div>
                        <div>
                            <div className="text-[10px] font-mono text-zinc-500 uppercase">Email</div>
                            <div className="text-lg font-bold group-hover:text-primary transition-colors">pedro@trindade.dev</div>
                        </div>
                    </a>

                    <a href="https://pt.linkedin.com/in/pedro-trindade-3b68a14" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                        <div className="p-4 bg-white/5 border border-white/10 text-[#0077B5] group-hover:bg-[#0077B5] group-hover:text-white transition-all">
                            <Linkedin size={24} />
                        </div>
                        <div>
                            <div className="text-[10px] font-mono text-zinc-500 uppercase">Professional</div>
                            <div className="text-lg font-bold group-hover:text-[#0077B5] transition-colors">linkedin.com/in/pedro-trindade</div>
                        </div>
                    </a>

                    <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                        <div className="p-4 bg-white/5 border border-white/10 text-white group-hover:bg-white group-hover:text-background transition-all">
                            <Github size={24} />
                        </div>
                        <div>
                            <div className="text-[10px] font-mono text-zinc-500 uppercase">Code Repos</div>
                            <div className="text-lg font-bold group-hover:text-white transition-colors">github.com/ptrindade</div>
                        </div>
                    </a>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="glass p-10 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <MessageCircle size={120} className="text-primary" />
                </div>

                <form className="flex flex-col gap-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Your Identity</label>
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full bg-white/5 border border-white/10 px-6 py-4 outline-none focus:border-primary transition-colors sharp-border"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Digital Address</label>
                        <input
                            type="email"
                            placeholder="email@example.com"
                            className="w-full bg-white/5 border border-white/10 px-6 py-4 outline-none focus:border-primary transition-colors sharp-border"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Message Payload</label>
                        <textarea
                            rows={4}
                            placeholder="Tell me about your project..."
                            className="w-full bg-white/5 border border-white/10 px-6 py-4 outline-none focus:border-primary transition-colors sharp-border resize-none"
                        />
                    </div>

                    <button className="flex items-center justify-center gap-3 px-8 py-5 bg-primary text-background font-bold uppercase text-sm sharp-border hover:bg-white hover:text-black transition-all group">
                        Send Message
                        <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default Contact;
