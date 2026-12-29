import { useState } from 'react'
import { Atom, Code2, Terminal, Sparkles, Bot, Orbit, WandSparkles, Plus, Minus } from 'lucide-react'

const skills = [
  ['React', Atom, '#67e8f9', 'Build reusable components and manage interactive views like this grid.'],
  ['HTML & CSS', Code2, '#fdba74', 'Structure pages with semantic HTML and adapt layouts to different screens.'],
  ['Basic Python', Terminal, '#fde68a', 'Write small scripts and practice algorithms and data structures.'],
  ['ChatGPT', Bot, '#6ee7b7', 'Explore alternative solutions and work through bugs.'],
  ['Gemini AI', Sparkles, '#93c5fd', 'Compare ideas and turn long documents into concise notes.'],
  ['Antigravity IDE', Orbit, '#c4b5fd', 'Plan changes, edit files and review code with an AI assistant.'],
  ['Vibe Coding', WandSparkles, '#f9a8d4', 'Describe an interface, prototype it with AI and refine it in the browser.'],
]

// Pointer spotlight and grid adapted from @themeocean’s Tech Stack Bento.
function SkillTile({ skill, className }) {
  const [name, Icon, color, description] = skill
  const [open, setOpen] = useState(false)
  function spotlight(event) {
    const tile = event.currentTarget
    const bounds = tile.getBoundingClientRect()
    tile.style.setProperty('--x', `${event.clientX - bounds.left}px`)
    tile.style.setProperty('--y', `${event.clientY - bounds.top}px`)
  }
  const Toggle = open ? Minus : Plus
  return (
    <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
      onPointerDown={spotlight} onPointerMove={spotlight} style={{ '--accent': color }}
      className={`skill-tile ${className}`}>
      <span className="flex items-center justify-between text-[var(--accent)]">
        <Icon size={34} strokeWidth={1.6} />
        <Toggle size={18} />
      </span>
      <span className="block mt-auto pt-5 font-semibold">{name}</span>
      {open && <span className="block mt-2 text-sm leading-5 text-slate-300">{description}</span>}
    </button>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto pt-16">
      <h2 className="text-3xl sm:text-4xl text-center font-bold">Tech <span className="text-gradient">Stack</span></h2>
      <p className="text-center text-sm text-slate-400 mt-3 mb-7">Select a skill to see how I use it.</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {skills.map((skill, index) => (
          <SkillTile key={skill[0]} skill={skill} className={index === 0 ? 'col-span-2' : ''} />
        ))}
      </div>
    </section>
  )
}
