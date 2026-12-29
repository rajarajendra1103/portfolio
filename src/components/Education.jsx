import React from 'react';
import { motion as Motion } from 'framer-motion';

const Education = () => {
    const education = [
        {
            school: "NRI Institute of Technology",
            degree: "B.Tech in CSD",
            year: "2024 – Present",
            score: "GPA: 7.1 / 10.0",
            location: "Vijayawada"
        },
        {
            school: "Government Polytechnic",
            degree: "Diploma in ECE",
            year: "2020 – 2023",
            score: "Percentage: 65%",
            location: "Vijayawada"
        },
        {
            school: "Z P High School",
            degree: "Secondary Education",
            year: "2020",
            score: "Percentage: 95.3%",
            location: "Andhra Pradesh"
        }
    ];

    return (
        <section id="education" className="py-20">
            <h2 className="text-2xl sm:text-4xl font-bold mb-16 text-center text-neon-green">Education Journey</h2>

            <div className="max-w-3xl mx-auto space-y-8 relative">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-green via-neon-blue to-neon-purple opacity-30" />

                {education.map((item, index) => (
                    <Motion.div
                        key={index}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`relative flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                    >
                        {/* Dot */}
                        <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-black border-2 border-neon-green rounded-full z-10 box-content" />

                        {/* Content Card */}
                        <div className={`min-w-0 [overflow-wrap:anywhere] ml-10 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                            <div className="glass p-4 sm:p-6 rounded-xl hover:border-white/30 transition-colors">
                                <span className="text-neon-blue text-sm font-mono mb-2 block">{item.year}</span>
                                <h3 className="text-xl font-bold text-white mb-1">{item.school}</h3>
                                <p className="text-gray-300 text-sm mb-2">{item.degree}</p>
                                <div className="flex items-center gap-2 text-xs text-gray-400 justify-end flex-wrap">
                                    <span className={index % 2 === 0 ? 'md:ml-auto' : ''}>{item.location}</span>
                                    <span>•</span>
                                    <span className="text-neon-green">{item.score}</span>
                                </div>
                            </div>
                        </div>
                    </Motion.div>
                ))}
            </div>
        </section>
    );
};

export default Education;
