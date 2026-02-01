import { NavLink } from 'react-router-dom';
import { Terminal, LayoutGrid, Zap, Mail, Github, Linkedin, Activity } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const Navbar = () => {
    const navItems = [
        { name: 'Home', path: '/', icon: Terminal },
        { name: 'Templates', path: '/templates', icon: LayoutGrid },
        { name: 'Vibecoding', path: '/vibecoding', icon: Zap },
        { name: 'Pulse', path: '/blog', icon: Activity },
        { name: 'Skills', path: '/competencies', icon: LayoutGrid },
        { name: 'Contact', path: '/contact', icon: Mail },
    ];

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 glass flex items-center gap-1 sm:gap-4 border-white/20">
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        cn(
                            "flex items-center gap-2 px-4 py-2 transition-all duration-300 relative group",
                            isActive ? "text-primary bg-white/5" : "text-zinc-400 hover:text-zinc-100"
                        )
                    }
                >
                    <item.icon size={16} className="group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium hidden sm:block">{item.name}</span>

                    {/* Active Indicator */}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full opacity-0 group-[.active]:opacity-100 group-[.active]:w-full" />
                </NavLink>
            ))}

            <div className="w-[1px] h-4 bg-white/10 mx-2 hidden sm:block" />

            <div className="flex items-center gap-4 px-2 hidden sm:flex">
                <a href="https://pt.linkedin.com/in/pedro-trindade-3b68a14" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                    <Linkedin size={18} />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                    <Github size={18} />
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
