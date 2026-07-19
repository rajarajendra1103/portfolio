import React from 'react';
import { motion } from 'framer-motion';
import { MorphingCardStack } from '@/components/ui/morphing-card-stack';
import {
    ShieldCheck,
    Sprout,
    Compass,
    Terminal,
    Zap,
    Building2
} from 'lucide-react';
import checkerImg from '../assets/Checker.png';
import argoImg from '../assets/Argo.png';
import travelGuideImg from '../assets/Travel Guide.png';
import skillImg from '../assets/Skill.png';
import shadowImg from '../assets/shadow.png';
import civicImg from '../assets/civic.png';

const Projects = () => {
    const projects = [
        {
            id: "1",
            title: "CivicTwin AI",
            description: "A state-of-the-art AI-powered Digital Twin platform for urban planners, leveraging LLMs to simulate socio-economic and environmental impacts of infrastructure projects in real-time.",
            icon: <Building2 className="w-6 h-6 text-neon-pink" />,
            image: civicImg,
            githubUrl: "https://github.com/rajarajendra1103/CivicTwin-AI.git",
            demoUrl: "https://youtu.be/EnsMC_Gtynk?si=Wjba3BBAf7J39IQ5",
            color: "#1a1a1a"
        },
        {
            id: "2",
            title: "SkillMap Engine",
            description: "Next-Generation career diagnostic engine and developer skill profiler powered by Amazon Bedrock (Nova) and real-time telemetry.",
            icon: <Zap className="w-6 h-6 text-yellow-400" />,
            image: skillImg,
            githubUrl: "https://github.com/rajarajendra1103/SkillMap-Engine.git",
            demoUrl: "https://youtu.be/tm3IZDHevXQ?si=sE9HH2iwZrvobFN3",
            color: "#1a1a1a"
        },
        {
            id: "3",
            title: "Shadow Coder",
            description: "A next-generation technical interview and developer evaluation platform with high-fidelity playback, paste-event detection, and deep metric insights.",
            icon: <Terminal className="w-6 h-6 text-neon-purple" />,
            image: shadowImg,
            githubUrl: "https://github.com/rajarajendra1103/ShadowCoder.git",
            demoUrl: "https://youtu.be/k-Inl-gdlZY?si=_TL_S1OKn9kYFK4B",
            color: "#1a1a1a"
        },
        {
            id: "4",
            title: "AgroPilot",
            description: "An organic agricultural software featuring a detailed 10-stage seasonal roadmap, NPOP compliance tracking, and automated reporting with a glassmorphic BYOK API management system.",
            icon: <Sprout className="w-6 h-6 text-emerald-400" />,
            image: argoImg,
            githubUrl: "https://github.com/rajarajendra1103/AgroPilot.git",
            color: "#1a1a1a"
        },
        {
            id: "5",
            title: "AI Checker",
            description: "Detect misinformation with real-time analysis from a Multiplex News Engine. Use a neural network with the Ice Glass UI to provide verifiable truth.",
            icon: <ShieldCheck className="w-6 h-6 text-neon-blue" />,
            image: checkerImg,
            githubUrl: "https://github.com/rajarajendra1103/AI-Checker.git",
            color: "#1a1a1a"
        },
        {
            id: "6",
            title: "AI Travel Guide & Planner",
            description: "A smart, AI-driven Travel Guide & Planner. Scrapes real-time official tourism sites using Playwright + Gemini AI to deliver structured travel plans, packing lists, city guides, and an interactive AI travel assistant.",
            icon: <Compass className="w-6 h-6 text-cyan-400" />,
            image: travelGuideImg,
            githubUrl: "https://github.com/rajarajendra1103/tavel-guide.git",
            color: "#1a1a1a"
        }
    ];

    return (
        <section id="projects" className="py-20 min-h-[600px] flex flex-col justify-center">
            <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl font-bold mb-16 text-center"
            >
                Featured <span className="text-gradient">Projects</span>
            </motion.h2>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-20 flex justify-center"
            >
                <div className="w-full max-w-md">
                    <MorphingCardStack cards={projects} />
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;