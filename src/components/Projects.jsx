import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectCaseStudy from './ProjectCaseStudy'
import Reveal from './Reveal'
import SectionMark from './SectionMark'

const FILTERS = ['All', 'Live Deployed', 'Full-Stack / API', 'MERN']

function matchesFilter(project, item) {
  if (item === 'All') return true
  if (item === 'Live Deployed') return Boolean(project.live)
  return project.scopes?.includes(item)
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const handleOpenProject = (event) => {
      const target = projects.find((item) => item.id === event.detail)
      if (target) setActiveProject(target)
    }
    window.addEventListener('portfolio:open-project', handleOpenProject)
    return () => window.removeEventListener('portfolio:open-project', handleOpenProject)
  }, [])

  const filteredProjects = projects.filter((project) => matchesFilter(project, filter))

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 border-t border-white/[0.07] px-5 py-24 md:px-10 md:py-32"
    >
      {/* Cosmic Nebula Accent */}
      <div
        className="pointer-events-none absolute top-24 left-1/2 -z-10 h-[420px] w-[min(92vw,960px)] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(124, 155, 255, 0.16), rgba(139, 92, 246, 0.12) 48%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <SectionMark index="03" label="Selected Universe" />
              <h2 className="font-display text-[clamp(2.3rem,5vw,4.25rem)] leading-[0.96] font-bold tracking-[-0.04em] text-ink">
                Engineered Systems{' '}
                <span className="font-serif font-normal text-blue italic">&amp; Launches</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-mute md:text-right sm:text-[15px]">
              Open-source MERN, Next.js, and React full-stack applications synced directly from my public GitHub repositories.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="mt-10 flex flex-wrap items-center gap-2 border-y border-white/10 py-4"
            role="group"
            aria-label="Filter projects by category"
          >
            <span className="mr-2 font-mono text-[10px] tracking-[0.24em] text-mute uppercase">
              Scope
            </span>
            {FILTERS.map((item) => {
              const selected = filter === item
              const count = projects.filter((project) => matchesFilter(project, item)).length
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={selected}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs tracking-wide transition-colors ${
                    selected ? 'text-ink' : 'text-mute hover:text-ink'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-blue/50 bg-blue/12"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item}</span>
                  <span className="font-mono text-[10px] text-mute">{count}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-12 space-y-10 md:mt-16 md:space-y-14">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onOpen={setActiveProject} />
          ))}
        </div>
      </div>
      <ProjectCaseStudy project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
