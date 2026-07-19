import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles } from 'lucide-react';
import AnimatedCardStack from './ui/AnimatedCardStack';

const Skills = () => {
    const skillsList = [
        { name: "Vibe Coding", color: "border-neon-pink text-neon-pink" },
        { name: "HTML & CSS", color: "border-neon-blue text-neon-blue" },
        { name: "Basic Python", color: "border-yellow-400 text-yellow-400" },
        { name: "ChatGPT", color: "border-emerald-400 text-emerald-400" },
        { name: "Gemini AI", color: "border-neon-purple text-neon-purple" },
        { name: "AI Studio", color: "border-purple-400 text-purple-400" },
        { name: "Bolt AI", color: "border-cyan-400 text-cyan-400" },
        { name: "Anti-gravity IDE", color: "border-indigo-400 text-indigo-400" },
    ];

    return (
        <section id="skills" className="py-12 relative">
            <div className="glass rounded-3xl p-8 md:p-12 border-l-4 border-neon-blue shadow-[0_0_30px_rgba(0,243,255,0.15)]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <Cpu className="text-neon-blue" size={36} />
                        <h2 className="text-4xl font-bold text-neon-blue font-orbitron tracking-wide">Skills</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <p className="text-gray-300 text-lg leading-relaxed">
                                A curated suite of technologies, frameworks, and AI platforms powering my development workflow:
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {skillsList.map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                        className={`px-4 py-2 rounded-xl glass border ${skill.color} font-medium text-sm flex items-center gap-2 shadow-sm hover:scale-105 transition-transform cursor-pointer`}
                                    >
                                        <Sparkles size={14} />
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center">
                            <h3 className="text-xl font-bold mb-2 text-gradient font-orbitron">Interactive Skill Deck</h3>
                            <AnimatedCardStack />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
