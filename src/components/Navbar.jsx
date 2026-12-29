import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Code, User, Cpu, Briefcase, GraduationCap, Mail, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: 'About', icon: User, href: '#about' },
        { name: 'Skills', icon: Cpu, href: '#skills' },
        { name: 'Projects', icon: Briefcase, href: '#projects' },
        { name: 'Education', icon: GraduationCap, href: '#education' },
        { name: 'Contact', icon: Mail, href: '#contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
            <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex justify-between items-center">
                <Motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold font-orbitron text-gradient flex items-center gap-2"
                >
                    <Code className="text-neon-blue" />
                    <span>Raja</span>
                </Motion.div>

                {/* Desktop Menu */}
                <div className="hidden lg:flex gap-8">
                    {navItems.map((item, index) => (
                        <Motion.a
                            key={item.name}
                            href={item.href}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="text-gray-300 hover:text-neon-blue transition-colors flex items-center gap-2 font-medium"
                        >
                            <item.icon size={18} />
                            {item.name}
                        </Motion.a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-white"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <Motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:hidden absolute bg-black/90 top-20 left-4 right-4 glass rounded-2xl p-4 flex flex-col gap-4"
                >
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className="text-gray-300 hover:text-neon-blue px-4 py-2 rounded-lg hover:bg-white/5 flex items-center gap-3"
                        >
                            <item.icon size={20} />
                            {item.name}
                        </a>
                    ))}
                </Motion.div>
            )}
        </nav>
    );
};

export default Navbar;
