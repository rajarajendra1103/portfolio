import { ArrowUpRight, Github, Play } from 'lucide-react'

// Adapted from Course Design Cards by @kristen17.
const projects = [
  {
    title: 'Histograph', category: 'Research', cover: 'histograph', color: '#c4a4ff',
    video: 'https://youtu.be/oohWp7y7ArE?si=d-X7F1qUBLQvCkpB',
    summary: 'Explore connections between historical events and trace claims back to passages in primary sources.',
  },
  {
    title: 'TubeSearch', category: 'Video discovery', cover: 'tube', color: '#90baff',
    summary: 'Find YouTube videos by year and duration, compare searches side by side and watch results inline.',
    demo: 'https://tubesearch.netlify.app/',
  },
  {
    title: 'ReconIQ', category: 'Finance', cover: 'reconiq', color: '#5eead4',
    video: 'https://youtu.be/cLX_cuIR3dU?si=DYk3RWPr_O42N_ne',
    summary: 'Match payments to settlement statements, spot missing payouts and forecast cash flow for online stores.',
  },
  {
    title: 'CivicTwin AI', category: 'Urban planning', cover: 'civic', color: '#67e8f9',
    summary: 'Simulate infrastructure changes in a digital city and explore their social and environmental impact.',
    video: 'https://youtu.be/EnsMC_Gtynk',
  },
  {
    title: 'AgroPilot', category: 'Agriculture', cover: 'agro', color: '#bef264',
    summary: 'Plan an organic growing season in ten stages, track compliance and generate farm reports.',
  },
  {
    title: 'AI Checker', category: 'Media', cover: 'checker', color: '#fdad89',
    summary: 'Compare claims against multiple news sources to look for signs of misinformation.',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto pt-16">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">Featured <span className="text-gradient">Projects</span></h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map(({ title, category, cover, color, summary, demo, video }) => (
          <article key={title} style={{ '--accent': color }}
            className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#10121d] transition-colors hover:border-[var(--accent)] focus-within:border-[var(--accent)]">
            <div className="aspect-[1.75] overflow-hidden">
              <img src={`/projects/${cover}.webp`} alt="" loading="lazy"
                className="w-full h-full object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105" />
            </div>
            <div className="p-5 flex-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">{category}</p>
              <h3 className="text-xl font-bold mt-2 mb-3">{title}</h3>
              <p className="text-slate-300 text-sm leading-6">{summary}</p>
            </div>
            <footer className="flex items-center justify-between px-5 py-3 border-t border-white/10 bg-black/25">
              {video && <a className="flex items-center gap-1 text-sm hover:underline min-h-11" aria-label={`Watch ${title} demo`} href={video} target="_blank" rel="noreferrer"><Play size={16} /> Video</a>}
              <a href={demo || `https://github.com/rajarajendra1103/${title.replaceAll(' ', '-')}`}
                target="_blank" rel="noreferrer" aria-label={`${title} ${demo ? 'live demo' : 'on GitHub'}`}
                className="ml-auto flex items-center gap-2 rounded-full px-4 min-h-11 text-sm font-semibold text-black bg-[var(--accent)] hover:brightness-110">
                {!demo && <Github size={16} />}{demo ? 'Live demo' : 'GitHub'} <ArrowUpRight size={17} />
              </a>
            </footer>
          </article>
        ))}
      </div>
    </section>
  )
}
