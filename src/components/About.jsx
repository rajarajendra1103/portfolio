import { ArrowUpRight, BookOpen, FileText, MapPin, Search } from 'lucide-react'
import { resumeUrl } from './profile'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl pt-16">
      <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#112535] via-[#10121e] to-[#211531] p-5 sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <div>
          <div className="mb-4 flex items-center gap-2 text-sm text-cyan-300">
            <MapPin size={16} /> Vijayawada, India
          </div>
          <h2 className="mb-5 text-3xl font-bold sm:text-4xl">About <span className="text-gradient">Me</span></h2>
          <p className="leading-7 text-slate-200">
            I’m Raja, a Computer Science student specializing in Data Science at NRI Institute of Technology.
          </p>
          <p className="mt-3 leading-7 text-slate-300">
            I like building tools that help people find and verify information. With TubeSearch,
            I explored how to find older videos. With Histograph, I focused on tracing historical claims back to their sources.
          </p>
          <a href={resumeUrl} target="_blank" rel="noreferrer"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-neon-blue px-5 font-semibold text-black hover:bg-cyan-200">
            <FileText size={18} /> See my résumé <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="grid gap-3">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <Search className="mb-3 text-cyan-300" />
            <h3 className="font-semibold">Web development</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">Search tools and responsive interfaces for phones and desktops.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <BookOpen className="mb-3 text-violet-300" />
            <h3 className="font-semibold">Data science & AI</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">Connecting records, comparing sources and spotting discrepancies in data.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
