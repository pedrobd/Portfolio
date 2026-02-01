import { useState, useEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Loader2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

interface Post {
    title: string;
    slug: string;
    date: string;
    file: string;
    image?: string;
}

export default function Blog() {
    const { slug } = useParams();
    const [posts, setPosts] = useState<Post[]>([]);
    const [selectedPost, setSelectedPost] = useState<Post | null>(null);
    const [content, setContent] = useState<string>('');
    const [loading, setLoading] = useState(true);

    const loadPostContent = useCallback(async (post: Post) => {
        setLoading(true);
        try {
            const res = await fetch(`/blog/posts/${post.file}`);
            const text = await res.text();
            setContent(text);
            setSelectedPost(post);
        } catch (err) {
            console.error("Erro ao carregar post");
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        const init = async () => {
            try {
                const res = await fetch('/blog/posts/manifest.json');
                const data = await res.json();
                setPosts(data);

                if (slug) {
                    const post = data.find((p: Post) => p.slug === slug);
                    if (post) {
                        loadPostContent(post);
                    } else {
                        setSelectedPost(null);
                    }
                } else {
                    setSelectedPost(null);
                }
            } catch (err) {
                console.error("Erro ao carregar manifest");
            }
            setLoading(false);
        };
        init();
    }, [slug, loadPostContent]);

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-slate-200 selection:bg-primary/30">
            <div className="max-w-5xl mx-auto px-6 py-20">

                <div className="mb-16 flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                            Technical Insights
                        </h1>
                        <p className="text-slate-400 max-w-xl">
                            Strategic deep-dives into agentic SEO, technical architecture, and the future of vibecoding.
                        </p>
                    </div>
                    <Link to="/" className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2 text-sm uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Link>
                </div>

                {loading && !selectedPost ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                ) : !selectedPost ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {posts.map((post) => (
                            <Link
                                to={`/blog/${post.slug}`}
                                key={post.slug}
                                className="group cursor-pointer rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 relative overflow-hidden flex flex-col"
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
                                    <div className="flex items-center gap-2 text-xs text-primary font-mono mb-4 uppercase tracking-tighter">
                                        <Calendar className="w-3 h-3" /> {post.date}
                                    </div>
                                    <h2 className="text-xl font-semibold mb-2 leading-tight group-hover:text-white transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-sm text-slate-400 line-clamp-2">
                                        Data-driven snapshots of agentic ecosystems and performance-led technical strategies.
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="prose prose-invert prose-primary max-w-none" // Note: prose-primary might require custom config, I check prose-green vs prose-p
                    >
                        <Link
                            to="/blog"
                            className="mb-8 flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-mono"
                        >
                            <ArrowLeft className="w-4 h-4" /> ARTICLE_LIST
                        </Link>
                        <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-sm">
                            <ReactMarkdown
                                components={{
                                    h1: ({ node, ...props }) => <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 mt-2" {...props} />,
                                    h2: ({ node, ...props }) => <h2 className="text-2xl font-semibold text-primary mb-4 mt-8" {...props} />,
                                    h3: ({ node, ...props }) => <h3 className="text-xl font-medium text-primary mb-3 mt-6" {...props} />,
                                    p: ({ node, ...props }) => <p className="text-slate-300 leading-relaxed mb-4 text-base" {...props} />,
                                    ul: ({ node, ...props }) => <ul className="list-disc list-inside space-y-2 mb-6 text-slate-300 ml-4" {...props} />,
                                    ol: ({ node, ...props }) => <ol className="list-decimal list-inside space-y-2 mb-6 text-slate-300 ml-4" {...props} />,
                                    li: ({ node, ...props }) => <li className="pl-2" {...props} />,
                                    a: ({ node, ...props }) => <a className="text-primary hover:text-white underline underline-offset-4 transition-colors" {...props} />,
                                    img: ({ node, ...props }) => (
                                        <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 my-8 shadow-2xl bg-white/5">
                                            <img className="w-full h-full object-cover" {...props} />
                                        </div>
                                    ),
                                    blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-primary pl-4 py-1 my-6 italic text-slate-400 bg-white/5 rounded-r-lg" {...props} />,
                                    code: ({ node, ...props }) => <code className="bg-black/30 text-primary px-1.5 py-0.5 rounded text-sm font-mono border border-white/10" {...props} />
                                }}
                            >
                                {content}
                            </ReactMarkdown>
                        </div>
                    </motion.div>
                )}

            </div>
        </div>
    );
}
