"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

import htmlImg from "../../assets/html.png"
import cssImg from "../../assets/css.png"
import pythonImg from "../../assets/python.jpg"
import chatgptImg from "../../assets/chatgpt.png"
import geminiImg from "../../assets/gemini.png"
import aiStudioImg from "../../assets/ai studio.png"
import boltImg from "../../assets/bolt.png"
import agImg from "../../assets/AG.jpg"

const cardData = {
    1: {
        title: "Vibe Coding",
        description: "Creating software that feels alive",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60",
    },
    2: {
        title: "HTML",
        description: "Standard Markup Language",
        image: htmlImg,
    },
    3: {
        title: "CSS",
        description: "Styling & Animations",
        image: cssImg,
    },
    4: {
        title: "Basic Python",
        description: "Automation & Scripting",
        image: pythonImg,
    },
    5: {
        title: "ChatGPT",
        description: "AI Assisted Development",
        image: chatgptImg,
    },
    6: {
        title: "Gemini AI",
        description: "Multimodal AI Integration",
        image: geminiImg,
    },
    7: {
        title: "AI Studio",
        description: "Prototyping with AI",
        image: aiStudioImg,
    },
    8: {
        title: "Bolt AI",
        description: "Rapid Development",
        image: boltImg,
    },
    9: {
        title: "Anti-gravity",
        description: "AI powered IDE",
        image: agImg,
    },
}

const initialCards = [
    { id: 1, contentType: 1 },
    { id: 2, contentType: 2 },
    { id: 3, contentType: 3 },
]

const positionStyles = [
    { scale: 1, y: 12 },
    { scale: 0.95, y: -16 },
    { scale: 0.9, y: -44 },
]

const exitAnimation = {
    y: 340,
    scale: 1,
    zIndex: 10,
}

const enterAnimation = {
    y: -16,
    scale: 0.9,
}

function CardContent({ contentType }) {
    const data = cardData[contentType]

    return (
        <div className="flex h-full w-full flex-col gap-4">
            <div className="-outline-offset-1 flex h-[200px] w-full items-center justify-center overflow-hidden rounded-xl outline outline-black/10 dark:outline-white/10">
                <img
                    src={data.image || "/placeholder.svg"}
                    alt={data.title}
                    className="h-full w-full select-none object-cover"
                />
            </div>
            <div className="flex w-full items-center justify-between gap-2 px-3 pb-6">
                <div className="flex min-w-0 flex-1 flex-col text-black">
                    <span className="truncate font-medium text-lg">{data.title}</span>
                    <span className="text-sm text-gray-500">{data.description || "Tech Skill"}</span>
                </div>
                <button className="flex h-10 shrink-0 cursor-pointer select-none items-center gap-0.5 rounded-full bg-black pl-4 pr-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors">
                    View
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="square"
                    >
                        <path d="M9.5 18L15.5 12L9.5 6" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

function AnimatedCard({
    card,
    index,
    isAnimating,
}) {
    const { scale, y } = positionStyles[index] ?? positionStyles[2]
    const zIndex = index === 0 && isAnimating ? 10 : 3 - index

    const exitAnim = index === 0 ? exitAnimation : undefined
    const initialAnim = index === 2 ? enterAnimation : undefined

    return (
        <motion.div
            key={card.id}
            initial={initialAnim}
            animate={{ y, scale }}
            exit={exitAnim}
            transition={{
                type: "spring",
                duration: 1,
                bounce: 0,
            }}
            style={{
                zIndex,
                left: "50%",
                x: "-50%",
                bottom: 0,
            }}
            className="absolute flex h-[350px] w-[300px] sm:w-[350px] items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white p-2 shadow-2xl will-change-transform"
        >
            <CardContent contentType={card.contentType} />
        </motion.div>
    )
}

export default function AnimatedCardStack() {
    const [cards, setCards] = useState(initialCards)
    const [isAnimating, setIsAnimating] = useState(false)
    const [nextId, setNextId] = useState(4)

    const handleAnimate = () => {
        setIsAnimating(true)

        // Calculate next contentType using modulo operator based on total cards
        const totalCards = Object.keys(cardData).length;
        // Last card in current deck's contentType
        const lastCardContentType = cards[cards.length - 1].contentType;
        // Next contentType is (last + 1), but if it exceeds total, wrap to 1
        const nextContentType = (lastCardContentType % totalCards) + 1;

        setCards([...cards.slice(1), { id: nextId, contentType: nextContentType }])
        setNextId((prev) => prev + 1)
        setIsAnimating(false)
    }

    return (
        <div className="flex w-full flex-col items-center justify-center pt-8">
            <div className="relative h-[400px] w-full overflow-hidden">
                <AnimatePresence initial={false}>
                    {cards.slice(0, 3).map((card, index) => (
                        <AnimatedCard key={card.id} card={card} index={index} isAnimating={isAnimating} />
                    ))}
                </AnimatePresence>
            </div>

            <div className="relative z-10 -mt-8 flex w-full items-center justify-center border-t border-white/10 py-4">
                <button
                    onClick={handleAnimate}
                    className="flex h-10 cursor-pointer select-none items-center justify-center gap-2 overflow-hidden rounded-lg bg-neon-purple/20 border border-neon-purple px-6 font-bold text-neon-purple hover:bg-neon-purple hover:text-white transition-all active:scale-[0.98]"
                >
                    Next Tech
                </button>
            </div>
        </div>
    )
}

