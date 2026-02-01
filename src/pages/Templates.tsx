import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Download } from 'lucide-react';

export const templates = [
    {
        id: 1,
        title: 'SYNTYX Spatial Studio',
        category: 'HTML / CSS / JS',
        price: 'Free',
        image: '/templates/template1/assets/operator.png',
        badge: 'Free',
        previewUrl: '/templates/template1/index.html',
        downloadUrl: '/templates/template1.zip'
    },
    {
        id: 2,
        title: 'AURA AI Platform',
        category: 'Editorial SaaS',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800',
        badge: 'Free',
        previewUrl: '/templates/template2/index.html',
        downloadUrl: '/templates/template2.zip'
    },
    {
        id: 3,
        title: 'Nova Financial Ecosystem',
        category: 'Next.js 15 / SaaS',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
        badge: 'Free',
        previewUrl: '/templates/template3/index.html',
        downloadUrl: '/templates/template3.zip'
    },


    {
        id: 4,
        title: 'Cyberpunk SaaS Landing',
        category: 'Next.js 15',
        price: '$49',
        image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=800',
        badge: 'Premium',
        previewUrl: '#',
        downloadUrl: '#'
    },
    {
        id: 5,
        title: 'Minimal Blog Engine',
        category: 'Contentful',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800',
        badge: 'Free',
        previewUrl: '#',
        downloadUrl: '#'
    },
    {
        id: 6,
        title: 'Vibecoding VSCode Theme',
        category: 'Extension',
        price: 'Free',
        image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800',
        badge: 'Free',
        previewUrl: '#',
        downloadUrl: '#'
    }
];

const Templates = () => {
    return (
        <div className="flex flex-col gap-16">
            <header className="flex flex-col gap-4 max-w-2xl">
                <h1 className="text-5xl font-display font-bold">Templates & Resources</h1>
                <p className="text-zinc-400">
                    A collection of high-quality assets, code modules, and full-stack templates
                    crafted for the modern web.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {templates.map((template, i) => (
                    <motion.div
                        key={template.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="group relative flex flex-col bg-white/[0.02] border border-white/10 hover:border-primary/40 transition-all duration-500 overflow-hidden"
                    >
                        {/* Image Container */}
                        <div className="relative h-56 overflow-hidden">
                            <img
                                src={template.image}
                                alt={template.title}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-background/40 group-hover:bg-transparent transition-all duration-500" />

                            {/* Badge */}
                            <div className={`absolute top-4 left-4 px-3 py-1 text-[10px] uppercase font-bold tracking-widest ${template.badge === 'Free' ? 'bg-primary text-background' : 'bg-accent text-white'
                                }`}>
                                {template.badge}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 flex flex-col gap-4">
                            <div>
                                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{template.category}</span>
                                <h3 className="text-xl font-bold mt-1 group-hover:text-primary transition-colors">{template.title}</h3>
                            </div>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-lg font-mono font-bold">{template.price}</span>
                                <div className="flex gap-2">
                                    <a
                                        href={template.previewUrl}
                                        target={template.previewUrl !== '#' ? "_blank" : undefined}
                                        rel="noopener noreferrer"
                                        className="p-2 bg-white/5 border border-white/10 hover:bg-primary hover:text-background transition-all"
                                    >
                                        <Eye size={18} />
                                    </a>
                                    <a
                                        href={template.downloadUrl}
                                        download
                                        className="p-2 bg-white/5 border border-white/10 hover:bg-primary hover:text-background transition-all"
                                    >
                                        {template.badge === 'Premium' ? <ShoppingCart size={18} /> : <Download size={18} />}
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Hover Accent Line */}
                        <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-500" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Templates;
