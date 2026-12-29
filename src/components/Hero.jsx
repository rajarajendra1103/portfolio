import { createElement } from "react";
import { resumeUrl } from './profile';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Youtube, FileText } from 'lucide-react';

const shortcuts = [
    { label: 'GitHub', href: 'https://github.com/rajarajendra1103', icon: Github },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/raja-rajendra-prasad-chodagiri-67256331b', icon: Linkedin },
    { label: 'YouTube', href: 'https://www.youtube.com/@rajarajendraprasadch7', icon: Youtube },
    { label: 'Email', href: 'mailto:rajarajendraprasad123@gmail.com', icon: Mail },
    { label: 'See my résumé', href: resumeUrl, icon: FileText },
];

const Hero = () => {
    return (
        <section className="min-h-[80vh] flex flex-col justify-center items-center relative py-10 sm:py-20">
            <Motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="text-center w-full z-10"
            >
                <Motion.span
                    className="text-neon-green font-orbitron tracking-widest text-sm mb-4 block"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    WELCOME TO MY UNIVERSE
                </Motion.span>

                <h1 className="text-[clamp(1.75rem,8vw,3rem)] leading-tight md:text-7xl font-bold mb-6">
                    Hi, I'm <span className="text-gradient">Raja Rajendra Prasad</span>
                </h1>

                <h2 className="text-2xl md:text-3xl text-gray-300 mb-8 font-light">
                    Futuristic <span className="text-neon-blue font-semibold">Vibe Coding</span> & Data Science
                </h2>

                <p className="max-w-xl mx-auto text-gray-400 mb-10 leading-relaxed">
                    Computer Science Student specializing in Data Science. I build web apps and explore AI with Python.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center">
                    <Motion.a
                        href="#projects"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-neon-blue text-black font-bold py-3 px-8 rounded-full flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:shadow-[0_0_40px_rgba(0,243,255,0.6)] transition-shadow"
                    >
                        View Projects <ArrowRight size={20} />
                    </Motion.a>

                    <Motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="border border-neon-purple text-neon-purple font-bold py-3 px-8 rounded-full hover:bg-neon-purple hover:text-white transition-colors"
                    >
                        Contact Me
                    </Motion.a>
                </div>

                <div role="group" aria-label="Profile shortcuts"
                    className="mt-7 mx-auto flex w-fit max-w-full items-center justify-center gap-1 sm:gap-3">
                    {shortcuts.map(({ label, href, icon: Icon }) => (
                        <a key={label} href={href} aria-label={label} title={label}
                            target={href.startsWith('https:') || href === resumeUrl ? '_blank' : undefined}
                            rel="noreferrer"
                            className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 text-slate-200 hover:border-neon-blue hover:text-neon-blue focus-visible:outline-neon-blue">
                            {createElement(Icon, { size: 21, "aria-hidden": true })}
                            {href === resumeUrl && <span className="hidden sm:inline pr-3 text-sm">Résumé</span>}
                        </a>
                    ))}
                </div>
            </Motion.div>

            {/* Floating 3D-like Elements */}
            <Motion.div
                className="absolute top-20 left-10 w-24 h-24 border-2 border-neon-pink/30 rounded-lg hidden md:block"
                animate={{
                    rotate: [0, 180, 360],
                    y: [0, -30, 0]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <Motion.div
                className="absolute bottom-20 right-10 w-32 h-32 border border-neon-blue/20 rounded-full hidden md:block"
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, -20, 0]
                }}
                transition={{ duration: 8, repeat: Infinity }}
            />
        </section>
    );
};

export default Hero;
