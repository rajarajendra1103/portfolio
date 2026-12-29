import React from 'react';
import { motion as Motion } from 'framer-motion';
import { User, Code2, Brain, Sparkles } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-12 relative">
            <div className="glass rounded-3xl p-4 sm:p-8 lg:p-12 border-l-4 border-neon-purple shadow-[0_0_30px_rgba(176,38,255,0.15)]">
                <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <User className="text-neon-purple" size={36} />
                        <h2 className="text-2xl sm:text-4xl font-bold text-neon-purple font-orbitron tracking-wide">About Me</h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        <div className="space-y-6">
                            <p className="text-gray-300 text-lg leading-relaxed">
                                I am a <strong className="text-white font-semibold">Computer Science student</strong> specializing in <span className="text-neon-blue">Data Science</span> at NRI Institute of Technology, Vijayawada.
                                My passion lies in <strong className="text-neon-pink">Vibe Coding</strong>—creating software that feels alive, dynamic, and impactful.
                            </p>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                Currently, I am actively developing skills in Web Development and AI.
                                I love building real-world applications, from classification websites to next-gen storytelling platforms using AI tools.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="glass p-5 rounded-2xl border border-white/10 hover:border-neon-blue/40 transition-all">
                                <Code2 className="text-neon-blue mb-3" size={28} />
                                <h3 className="font-bold text-white mb-1">Web Development</h3>
                                <p className="text-xs text-gray-400">Crafting dynamic & interactive web applications</p>
                            </div>
                            <div className="glass p-5 rounded-2xl border border-white/10 hover:border-neon-purple/40 transition-all">
                                <Brain className="text-neon-purple mb-3" size={28} />
                                <h3 className="font-bold text-white mb-1">Data Science & AI</h3>
                                <p className="text-xs text-gray-400">Leveraging data insights & AI tools</p>
                            </div>
                            <div className="glass p-5 rounded-2xl border border-white/10 hover:border-neon-pink/40 transition-all sm:col-span-2">
                                <Sparkles className="text-neon-pink mb-3" size={28} />
                                <h3 className="font-bold text-white mb-1">Vibe Coding</h3>
                                <p className="text-xs text-gray-400">Building seamless digital experiences driven by modern AI ideation</p>
                            </div>
                        </div>
                    </div>
                </Motion.div>
            </div>
        </section>
    );
};

export default About;
