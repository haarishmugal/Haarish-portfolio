import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'

export default function ProjectCaseStudy({ project, onClose }) {
  const dialogRef = useRef(null)
  const closeButton = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previousFocus = document.activeElement
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()

    const keydown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = [...dialogRef.current.querySelectorAll('a[href], button:not([disabled])')]
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', keydown)
    return () => {
      document.body.style.overflow = oldOverflow
      window.removeEventListener('keydown', keydown)
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/15 bg-void p-5 shadow-2xl sm:rounded-3xl sm:p-8"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            exit={{ y: 12 }}
          >
            <header className="mb-7 flex items-start justify-between gap-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-blue uppercase">
                  {project.category} / Case Study
                </p>
                <h2 id="case-study-title" className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
                  {project.title}
                </h2>
                <p className="mt-2 font-serif text-xl italic text-mute">{project.subtitle}</p>
                {(project.role || project.timeline) && (
                  <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-cyan uppercase">
                    {[project.role, project.timeline].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>
              <button
                ref={closeButton}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-ink hover:border-blue/50"
              >
                <X size={18} />
              </button>
            </header>

            {project.architectureFlow?.length > 0 && (
              <section className="mb-7 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5" aria-labelledby="architecture-flow-title">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 id="architecture-flow-title" className="font-display text-lg font-semibold text-ink">System flow</h3>
                  <p className="text-xs text-mute">{project.architectureEvidence}</p>
                </div>
                <ol aria-label={`${project.title} system flow`} className="mt-4 grid gap-3 md:grid-cols-3">
                  {project.architectureFlow.map((step, index) => (
                    <li key={step.label} className="min-w-0 rounded-xl border border-white/10 bg-void/60 p-4">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-blue">STEP 0{index + 1}</span>
                      <h4 className="mt-2 font-display text-base font-semibold text-ink">{step.label}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-mute">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <section className="border-t border-white/10 pt-5">
                <h3 className="font-display text-lg font-semibold text-ink">Problem</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{project.problem || project.description}</p>
              </section>
              <section className="border-t border-white/10 pt-5">
                <h3 className="font-display text-lg font-semibold text-ink">Architecture / Solution</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{project.architecture || project.description}</p>
              </section>
              <section className="border-t border-white/10 pt-5">
                <h3 className="font-display text-lg font-semibold text-ink">Key Features</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-mute">
                  {(project.highlights || []).map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
              <section className="border-t border-white/10 pt-5">
                <h3 className="font-display text-lg font-semibold text-ink">Tech Stack</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {(project.tags || []).map((tag) => (
                    <li key={tag} className="rounded-full border border-blue/20 bg-blue/5 px-3 py-1.5 font-mono text-[11px] text-ink">{tag}</li>
                  ))}
                </ul>
              </section>
              {project.engineeringDecisions?.length > 0 && (
                <section className="border-t border-white/10 pt-5 sm:col-span-2">
                  <h3 className="font-display text-lg font-semibold text-ink">Engineering Decisions</h3>
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-mute">
                    {project.engineeringDecisions.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
              )}
            </div>

            {(project.github || project.live) && (
              <footer className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-ink">
                    GitHub <ArrowUpRight size={13} />
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-blue px-4 py-2 text-sm font-semibold text-void">
                    Live Demo <ArrowUpRight size={13} />
                  </a>
                )}
              </footer>
            )}
            {project.linksNote && <p className="mt-4 text-xs leading-relaxed text-mute">{project.linksNote}</p>}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
