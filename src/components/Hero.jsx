import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

const PlanetScene = lazy(() => import('./PlanetScene'))
const ease = [0.22, 1, 0.36, 1]

function StaticPlanet() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="h-64 w-64 rounded-full border border-blue/30 bg-[radial-gradient(circle_at_35%_30%,#354894,#131a3a_55%,#050712)] shadow-[0_0_100px_rgba(124,155,255,0.16)] md:h-96 md:w-96" />
    </div>
  )
}

export default function Hero() {
  const [loadPlanet, setLoadPlanet] = useState(false)
  const reduce = useReducedMotion()
  const readout = useRef(null)
  const letters = profile.name.toUpperCase().split('')

  useEffect(() => {
    const node = readout.current
    if (!node) return undefined
    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth).toFixed(3)
      const y = (event.clientY / window.innerHeight).toFixed(3)
      node.textContent = `${x} / ${y}`
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    const saveData = navigator.connection?.saveData
    if (reduce || saveData || window.innerWidth < 768) return undefined

    let idleId
    let timeoutId
    const load = () => setLoadPlanet(true)
    if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(load, { timeout: 1800 })
    else timeoutId = window.setTimeout(load, 500)

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback(idleId)
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [reduce])

  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden pt-20 pb-14 md:pt-24 md:pb-16"
    >
      {/* 3D Animated Planet Stage */}
      <div
        className="pointer-events-none absolute inset-x-0 top-12 h-[50vh] md:inset-y-0 md:left-auto md:top-0 md:h-full md:w-[58%]"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-75 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 60% 45%, rgba(124, 155, 255, 0.22), rgba(139, 92, 246, 0.16) 38%, transparent 70%)',
          }}
        />
        <Suspense fallback={<StaticPlanet />}>
          {loadPlanet ? <PlanetScene /> : <StaticPlanet />}
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% via-void/35 to-void md:bg-gradient-to-l md:from-transparent md:via-void/30 md:to-void" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-end px-5 pt-[36vh] md:justify-center md:px-10 md:pt-0">
        {/* Subtle Telemetry Strip */}
        <motion.div
          className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-4 md:mb-10 md:max-w-2xl"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] text-blue uppercase">
            <Sparkles size={13} className="text-violet" />
            <span>Digital Universe</span>
          </div>

          <p className="font-mono text-[11px] tracking-[0.16em] text-mute">
            <span className="mr-2 text-white/35">POS</span>
            <span ref={readout}>0.500 / 0.500</span>
          </p>
        </motion.div>

        <div className="max-w-2xl">
          {/* Role */}
          <motion.p
            className="text-xs font-medium tracking-[0.34em] text-cyan uppercase sm:text-[13px]"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: reduce ? 0 : 0.08, ease }}
          >
            {profile.role}
          </motion.p>

          {/* Name: HAARISH */}
          <h1 className="mt-3 font-display text-[clamp(2.5rem,11.5vw,9rem)] leading-[0.86] font-bold tracking-[-0.06em] text-ink">
            {letters.map((letter, index) => (
              <span key={`${letter}-${index}`} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block bg-gradient-to-b from-white via-ink to-blue/80 bg-clip-text text-transparent"
                  initial={reduce ? false : { y: '112%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.85,
                    ease,
                    delay: reduce ? 0 : 0.12 + index * 0.045,
                  }}
                >
                  {letter === ' ' ? '\u00a0' : letter}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Editorial tagline + short introduction */}
          <motion.p
            className="mt-5 font-serif text-2xl text-ink/90 italic sm:text-3xl"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: reduce ? 0 : 0.42, ease }}
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            className="mt-4 max-w-xl text-base leading-relaxed text-mute sm:text-[17px]"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: reduce ? 0 : 0.52, ease }}
          >
            {profile.intro}
          </motion.p>

          {/* Primary Actions + Social Links */}
          <motion.div
            className="mt-9 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: reduce ? 0 : 0.62, ease }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#8ba8ff] via-blue to-[#a78bfa] px-6 py-3.5 text-sm font-semibold tracking-wide text-void transition-all duration-300 hover:shadow-[0_0_28px_rgba(124,155,255,0.45)]"
              >
                <span>View Projects</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={profile.resume}
                download="Haarish-Resume.pdf"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium tracking-wide text-ink backdrop-blur-sm transition-all duration-300 hover:border-blue/55 hover:bg-blue/10"
              >
                <Download
                  size={16}
                  className="text-blue transition-transform duration-300 group-hover:translate-y-0.5"
                />
                <span>Download Resume</span>
              </a>
            </div>

            {/* GitHub & LinkedIn Icons */}
            <div className="flex items-center gap-3 sm:ml-2 sm:border-l sm:border-white/10 sm:pl-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Haarish on GitHub"
                title="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-mute transition-all duration-300 hover:border-blue/60 hover:bg-blue/10 hover:text-ink hover:shadow-[0_0_18px_rgba(124,155,255,0.25)]"
              >
                <GitHubIcon size={18} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Haarish on LinkedIn"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-mute transition-all duration-300 hover:border-violet/60 hover:bg-violet/10 hover:text-ink hover:shadow-[0_0_18px_rgba(139,92,246,0.28)]"
              >
                <LinkedInIcon size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
