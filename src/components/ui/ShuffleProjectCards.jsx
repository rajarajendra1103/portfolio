"use client";

import React, { useState, useRef } from 'react';
import { motion as Motion } from 'framer-motion';

const TestimonialCard = ({ handleShuffle, project, position, index }) => {
    const dragRef = useRef(0);
    const isFront = position === "front";

    return (
        <Motion.div
            style={{
                zIndex: position === "front" ? "2" : position === "middle" ? "1" : "0"
            }}
            animate={{
                rotate: position === "front" ? "-6deg" : position === "middle" ? "0deg" : "6deg",
                x: position === "front" ? "0%" : position === "middle" ? "33%" : "66%",
                scale: position === "front" ? 1 : position === "middle" ? 0.95 : 0.9
            }}
            drag={true}
            dragElastic={0.35}
            dragListener={isFront}
            dragConstraints={{
                top: 0,
                left: 0,
                right: 0,
                bottom: 0
            }}
            onDragStart={(e) => {
                dragRef.current = e.clientX;
            }}
            onDragEnd={(e) => {
                if (dragRef.current - e.clientX > 150) {
                    handleShuffle();
                }
                dragRef.current = 0;
            }}
            transition={{ duration: 0.35 }}
            className={`absolute left-0 top-0 flex flex-col items-center justify-between h-[500px] w-[350px] select-none rounded-2xl border-2 border-white/10 bg-black/40 backdrop-blur-md p-6 shadow-2xl transition-colors ${isFront ? "cursor-grab active:cursor-grabbing border-neon-purple/50" : "border-white/5"
                }`}
        >
            <div className="w-full h-48 overflow-hidden rounded-xl mb-4 relative">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </div>

            <div className="flex-1 flex flex-col items-center text-center">
                <h3 className="text-xl font-bold mb-2 text-white font-orbitron">{project.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-4 mb-4">{project.description}</p>

                <div className="mt-auto flex gap-2 w-full justify-center">
                    {project.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            <div className="w-full mt-6 pt-4 border-t border-white/10 flex justify-between items-center text-sm">
                <span className="text-neon-blue font-medium">Swipe to shuffle &rarr;</span>
                <span className="text-gray-500 font-mono">0{index + 1}</span>
            </div>
        </Motion.div>
    );
};

export default function ShuffleProjectCards({ projects }) {
    const [orderedProjects, setOrderedProjects] = useState(projects);

    const handleShuffle = () => {
        setOrderedProjects((prev) => {
            const newProjects = [...prev];
            const first = newProjects.shift();
            newProjects.push(first);
            return newProjects;
        });
    };

    return (
        <div className="w-full h-[550px] flex items-center justify-center overflow-hidden py-10">
            <div className="relative h-[500px] w-[350px] md:w-[450px]">
                {/* We map the reversed slice so the 'front' (index 0) renders last (on top in z-order if we didn't use z-index) 
            But we are using explicit z-index in the card, so standard map order is fine if z-index is correct.
            Actually, Framer Motion layout animations work best if keys stay consistent. 
            When we rotate the array, the key for the project stays the same.
        */}
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[350px]">
                    {orderedProjects.slice(0, 3).map((project, index) => {
                        // index 0 is front, 1 is middle, 2 is back
                        const position = index === 0 ? "front" : index === 1 ? "middle" : "back";
                        return (
                            <TestimonialCard
                                key={project.title} // Use title or link as key
                                project={project}
                                index={index}
                                handleShuffle={handleShuffle}
                                position={position}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
