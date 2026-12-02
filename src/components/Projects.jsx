import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectCaseStudy from './ProjectCaseStudy'
import Reveal from './Reveal'
import SectionMark from './SectionMark'

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)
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
              A live React storefront and a resume-listed MERN civic workflow project, with public code and demo availability shown clearly for each.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-10 md:mt-18 md:space-y-14">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onOpen={setActiveProject} />
          ))}
        </div>
      </div>
      <ProjectCaseStudy project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
