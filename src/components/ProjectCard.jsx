import { useState } from 'react'
import { ExternalLink, Layers, Sparkles } from 'lucide-react'
import ProjectArt from './ProjectArt'
import Reveal from './Reveal'
import { GitHubIcon } from './SocialIcons'

const ACCENTS = {
  blue: {
    borderHover: 'hover:border-blue/40',
    glow: 'rgba(124, 155, 255, 0.16)',
    badge: 'border-blue/30 bg-blue/10 text-blue',
    dot: 'bg-blue',
    button: 'from-[#8ba8ff] via-blue to-[#a78bfa]',
  },
  cyan: {
    borderHover: 'hover:border-cyan/40',
    glow: 'rgba(154, 215, 228, 0.15)',
    badge: 'border-cyan/30 bg-cyan/10 text-cyan',
    dot: 'bg-cyan',
    button: 'from-cyan via-[#7c9bff] to-blue',
  },
  violet: {
    borderHover: 'hover:border-violet/45',
    glow: 'rgba(139, 92, 246, 0.17)',
    badge: 'border-violet/35 bg-violet/10 text-[#c4b5fd]',
    dot: 'bg-violet',
    button: 'from-[#a78bfa] via-violet to-blue',
  },
}

function ActionButton({ href, label, icon: Icon, primary = false, accentStyles, unavailableNote }) {
  if (!href) {
    return (
      <span
        title={unavailableNote || `${label} link is not publicly available`}
        className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2.5 text-xs font-medium tracking-wide text-mute/75"
      >
        <Icon size={15} className="text-mute/65" />
        <span>{label}</span>
        <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-white/40 uppercase">
          Unavailable
        </span>
      </span>
    )
  }

  if (primary) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={`group/btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r ${accentStyles.button} px-5 py-2.5 text-xs font-semibold tracking-wide text-void transition-all duration-300 hover:shadow-[0_0_24px_rgba(124,155,255,0.4)]`}
      >
        <Icon size={15} />
        <span>{label}</span>
      </a>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium tracking-wide text-ink transition-all duration-300 hover:border-blue/50 hover:bg-blue/10"
    >
      <Icon size={15} className="text-blue" />
      <span>{label}</span>
    </a>
  )
}

export default function ProjectCard({ project, index, onOpen }) {
  const [imageError, setImageError] = useState(false)
  const theme = ACCENTS[project.accent] || ACCENTS.blue
  const reversed = index % 2 === 1
  const showScreenshot = Boolean(project.image) && !imageError

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    event.currentTarget.style.setProperty('--spot-x', `${x}%`)
    event.currentTarget.style.setProperty('--spot-y', `${y}%`)
  }

  return (
    <Reveal delay={index * 0.06}>
      <article
        onPointerMove={handlePointerMove}
        onClick={(event) => {
          if (event.target.closest('a, button, [role="button"]')) return
          onOpen(project)
        }}
        className={`group relative overflow-hidden rounded-3xl border ${
          project.isPlaceholder ? 'border-dashed border-violet/30 bg-[#070917]/70' : 'border-white/10 bg-[#070a18]/80'
        } cursor-pointer p-5 backdrop-blur-md transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue sm:p-7 lg:p-10 ${theme.borderHover}`}
      >
        {/* Interactive cursor spotlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(620px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${theme.glow}, transparent 60%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Screenshot / Cosmic Visual Viewport */}
          <div className={reversed ? 'lg:order-1 lg:col-span-7' : 'lg:order-2 lg:col-span-7'}>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#040610] shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
              {/* Browser / Cosmic Frame Chrome */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-blue/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-violet/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-cyan/70" />
                  <span className="ml-2 font-mono text-[10px] tracking-[0.16em] text-mute/70">
                    {project.id === 'ecotrack'
                      ? 'github.com/haarishmugal/ecotrack'
                      : project.id === 'zainab-seafoods'
                        ? 'zainabseafoods.vercel.app'
                        : project.id === 'mobilex'
                          ? 'mobilex-pi.vercel.app'
                          : `project://${project.id}`}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-mute uppercase">
                  <Layers size={11} className="text-blue" />
                  {showScreenshot ? 'Project screenshot' : 'Illustrative preview'}
                </span>
              </div>

              {/* Media Stage */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                  {showScreenshot ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <ProjectArt id={project.id} title={project.title} />
                  )}
                </div>

                {/* Subtle glass reflection sweep on hover */}
                <div
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Project Narrative & Controls */}
          <div className={reversed ? 'lg:order-2 lg:col-span-5' : 'lg:order-1 lg:col-span-5'}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-[0.22em] text-mute">
                {project.number}
              </span>
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.14em] uppercase ${theme.badge}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
                {project.category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium tracking-wide text-mute">
                {project.status}
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl leading-[1.02] font-semibold tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-2 font-serif text-xl text-blue/90 italic sm:text-2xl">
              {project.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-mute sm:text-[15px]">
              {project.description}
            </p>

            <button type="button" onClick={() => onOpen(project)} aria-haspopup="dialog" className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-blue/35 bg-blue/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue transition-colors hover:border-blue hover:bg-blue/15">
              Read case study <ExternalLink size={13} />
            </button>

            {/* Key Architectural Highlights */}
            {project.highlights?.length > 0 && (
              <ul className="mt-5 space-y-2 border-l border-white/10 pl-4">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink/80 sm:text-[13px]">
                    <Sparkles size={12} className="mt-1 shrink-0 text-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Technology Badges */}
            {project.tags?.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-wide text-ink/85 transition-colors group-hover:border-white/20"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            {/* GitHub & Live Demo Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
              <ActionButton
                href={project.github}
                label="GitHub"
                icon={GitHubIcon}
                accentStyles={theme}
                unavailableNote={project.linksNote}
              />
              <ActionButton
                href={project.live}
                label="Live Demo"
                icon={ExternalLink}
                primary
                accentStyles={theme}
                unavailableNote={project.linksNote}
              />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
