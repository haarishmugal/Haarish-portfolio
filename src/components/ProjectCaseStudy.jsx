import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'

export default function ProjectCaseStudy({ project, onClose }) {
  const closeButton = useRef(null)
  useEffect(() => {
    if (!project) return
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const keydown = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', keydown)
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener('keydown', keydown) }
  }, [project, onClose])

  return <AnimatePresence>
    {project && <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <motion.section role="dialog" aria-modal="true" aria-labelledby="case-study-title" className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/15 bg-void p-5 shadow-2xl sm:rounded-3xl sm:p-8" initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: 12 }}>
        <header className="mb-7 flex items-start justify-between gap-5">
          <div><p className="font-mono text-[11px] tracking-[0.2em] text-blue uppercase">{project.category} / Case Study</p><h2 id="case-study-title" className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{project.title}</h2><p className="mt-2 font-serif text-xl italic text-mute">{project.subtitle}</p></div>
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Close case study" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-ink hover:border-blue/50"><X size={18} /></button>
        </header>
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="border-t border-white/10 pt-5"><h3 className="font-display text-lg font-semibold text-ink">Problem</h3><p className="mt-2 text-sm leading-relaxed text-mute">{project.problem || project.description}</p></section>
          <section className="border-t border-white/10 pt-5"><h3 className="font-display text-lg font-semibold text-ink">Architecture / Solution</h3><p className="mt-2 text-sm leading-relaxed text-mute">{project.architecture || project.description}</p></section>
          <section className="border-t border-white/10 pt-5"><h3 className="font-display text-lg font-semibold text-ink">Key Features</h3><ul className="mt-2 space-y-2 text-sm leading-relaxed text-mute">{(project.highlights || []).map((item) => <li key={item}>• {item}</li>)}</ul></section>
          <section className="border-t border-white/10 pt-5"><h3 className="font-display text-lg font-semibold text-ink">Tech Stack</h3><ul className="mt-3 flex flex-wrap gap-2">{(project.tags || []).map((tag) => <li key={tag} className="rounded-full border border-blue/20 bg-blue/5 px-3 py-1.5 font-mono text-[11px] text-ink">{tag}</li>)}</ul></section>
        </div>
        {(project.github || project.live) && <footer className="mt-7 flex gap-3 border-t border-white/10 pt-5">{project.github && <a href={project.github} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-ink">GitHub <ArrowUpRight size={13} /></a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-blue px-4 py-2 text-sm font-semibold text-void">Live Demo <ArrowUpRight size={13} /></a>}</footer>}
      </motion.section>
    </motion.div>}
  </AnimatePresence>
}
