import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { about, signals } from '../data/profile'
import Reveal from './Reveal'
import SectionMark from './SectionMark'

const ease = [0.22, 1, 0.36, 1]

function KineticHeadline() {
  const reduce = useReducedMotion()

  return (
    <h2 className="font-display text-[clamp(2.35rem,5.4vw,4.75rem)] leading-[0.94] font-semibold tracking-[-0.045em] text-balance">
      {about.headlineLines.map((line, index) => (
        <span key={line.text} className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={reduce ? false : { y: '112%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{
              duration: 0.85,
              ease,
              delay: reduce ? 0 : index * 0.1,
            }}
          >
            {line.text}{' '}
            {line.em && (
              <span className="bg-gradient-to-r from-ink via-cyan to-blue bg-clip-text font-serif font-normal text-transparent italic">
                {line.em}
              </span>
            )}{' '}
            {line.tail && <span>{line.tail}</span>}
          </motion.span>
        </span>
      ))}
    </h2>
  )
}

function DisciplineTicker() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduce) return undefined
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % about.disciplines.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [reduce])

  return (
    <div className="mt-7 inline-flex items-center gap-3 border-y border-white/10 py-2.5 pr-4">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        {!reduce && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/70 opacity-75" />
        )}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
      </span>
      <span className="font-mono text-[11px] tracking-[0.22em] text-mute uppercase">Discipline</span>
      <span className="text-white/25" aria-hidden="true">
        /
      </span>
      <div className="relative h-5 min-w-[168px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={about.disciplines[index]}
            initial={reduce ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: -12, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="block font-mono text-xs tracking-[0.14em] text-ink uppercase"
          >
            {about.disciplines[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  )
}

function Astrolabe({ activeIndex, onSelect }) {
  const reduce = useReducedMotion()
  const stageRef = useRef(null)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const active = signals[activeIndex]

  const rings = [
    { r: 124, signalIdx: 3, color: 'rgba(139, 92, 246, 0.55)', dash: '4 7' },
    { r: 96, signalIdx: 2, color: 'rgba(124, 155, 255, 0.6)', dash: 'none' },
    { r: 68, signalIdx: 1, color: 'rgba(154, 215, 228, 0.7)', dash: '2 6' },
    { r: 42, signalIdx: 0, color: 'rgba(238, 241, 250, 0.65)', dash: 'none' },
  ]

  const handleMove = (event) => {
    if (reduce || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    setPointer({ x: nx * 10, y: ny * 10 })
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative mt-10 flex items-center justify-center py-4 sm:py-6"
    >
      {/* Ambient nebula behind astrolabe */}
      <div
        className="pointer-events-none absolute h-64 w-64 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(124,155,255,0.22) 0%, rgba(139,92,246,0.14) 48%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div className="relative flex w-full max-w-[340px] items-center justify-center sm:max-w-[380px]">
        <svg viewBox="0 0 300 300" className="h-auto w-full overflow-visible" aria-hidden="true">
          {/* Hairline crosshairs */}
          <line x1="150" y1="8" x2="150" y2="292" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />
          <line x1="8" y1="150" x2="292" y2="150" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />

          {/* Outer degree tick circle */}
          <circle
            cx="150"
            cy="150"
            r="142"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="0.75"
            strokeDasharray="1 8"
            className={reduce ? '' : 'orbit-dash-reverse'}
          />

          {/* Interactive orbital rings synced to architectural tenets */}
          {rings.map((ring) => {
            const isSelected = activeIndex === ring.signalIdx
            const angle = (ring.signalIdx * 72 - 35) * (Math.PI / 180)
            const mx = 150 + Math.cos(angle) * ring.r
            const my = 150 + Math.sin(angle) * ring.r
            return (
              <g
                key={ring.signalIdx}
                className="cursor-pointer"
                onClick={() => onSelect(ring.signalIdx)}
              >
                <circle
                  cx="150"
                  cy="150"
                  r={ring.r}
                  fill="none"
                  stroke={isSelected ? ring.color : 'rgba(255,255,255,0.1)'}
                  strokeWidth={isSelected ? '1.4' : '0.85'}
                  strokeDasharray={ring.dash === 'none' ? undefined : ring.dash}
                  className={
                    !reduce && ring.dash !== 'none'
                      ? ring.signalIdx % 2 === 0
                        ? 'orbit-dash'
                        : 'orbit-dash-reverse'
                      : ''
                  }
                  style={{ transition: 'stroke 300ms ease, stroke-width 300ms ease' }}
                />
                {/* Invisible wider hit target for effortless ring selection */}
                <circle cx="150" cy="150" r={ring.r} fill="none" stroke="transparent" strokeWidth="14" />
                <circle
                  cx={mx}
                  cy={my}
                  r={isSelected ? 4.5 : 2.6}
                  fill={isSelected ? '#9ad7e4' : 'rgba(238,241,250,0.45)'}
                  style={{ transition: 'all 300ms ease' }}
                />
              </g>
            )
          })}

          {/* Pointer-reactive reticle */}
          <g
            style={{
              transform: `translate(${pointer.x}px, ${pointer.y}px)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <circle cx="150" cy="150" r="20" fill="rgba(4,5,11,0.85)" stroke="rgba(124,155,255,0.45)" strokeWidth="1" />
          </g>
        </svg>

        {/* Central live focal readout */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.k}
              initial={reduce ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25, ease }}
              className="flex flex-col items-center"
            >
              <span className="font-mono text-[10px] tracking-[0.26em] text-cyan">{active.k}</span>
              <span className="mt-0.5 font-mono text-[9px] tracking-[0.22em] text-mute uppercase">
                {active.short}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating corner coordinates */}
        <div className="pointer-events-none absolute top-2 left-0 font-mono text-[10px] tracking-[0.2em] text-white/35">
          SYS // ARCH
        </div>
        <div className="pointer-events-none absolute right-0 bottom-2 font-mono text-[10px] tracking-[0.2em] text-white/35">
          LAYER {active.k}/04
        </div>
      </div>
    </div>
  )
}

export default function About() {
  const reduce = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="about" className="relative scroll-mt-20 overflow-x-clip px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionMark index="01" label="Identity" />
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Kinetic Headline, Narrative & Interactive Astrolabe */}
          <div className="lg:col-span-6">
            <KineticHeadline />

            <Reveal delay={0.14}>
              <DisciplineTicker />
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/90 text-pretty md:text-xl">
                {about.lead}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-mute text-pretty">
                {about.body}
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <Astrolabe activeIndex={activeIndex} onSelect={setActiveIndex} />
            </Reveal>
          </div>

          {/* Right Column: Interactive Hairline Architectural Tenets */}
          <div className="lg:col-span-6 lg:pt-2 lg:pl-6">
            <Reveal delay={0.12}>
              <div className="mb-4 flex items-center justify-between text-[11px] tracking-[0.26em] text-mute uppercase">
                <span>Operating Principles</span>
                <span className="font-mono text-blue">Select to align</span>
              </div>
            </Reveal>

            <ol className="relative">
              {signals.map((signal, index) => {
                const isActive = activeIndex === index
                return (
                  <Reveal key={signal.k} delay={0.08 + index * 0.06}>
                    <li className="relative border-t border-white/10 last:border-b">
                      {/* Active luminous beam gliding along the hairline */}
                      {isActive && (
                        <motion.span
                          layoutId="about-signal-beam"
                          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                          className="pointer-events-none absolute -top-px right-0 left-0 h-px bg-gradient-to-r from-cyan via-blue to-violet shadow-[0_0_12px_rgba(124,155,255,0.65)]"
                          aria-hidden="true"
                        />
                      )}

                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(index)}
                        onFocus={() => setActiveIndex(index)}
                        onClick={() => setActiveIndex(index)}
                        aria-expanded={isActive}
                        className="group w-full py-6 text-left transition-colors duration-300 focus-visible:outline-none md:py-7"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex items-baseline gap-4">
                            <span
                              className={`font-mono text-xs tracking-[0.22em] transition-colors duration-300 ${
                                isActive ? 'text-cyan' : 'text-blue/70 group-hover:text-blue'
                              }`}
                            >
                              {signal.k}
                            </span>
                            <h3
                              className={`font-display text-2xl tracking-tight transition-all duration-300 sm:text-3xl ${
                                isActive
                                  ? 'translate-x-1 text-ink'
                                  : 'text-ink/75 group-hover:translate-x-1 group-hover:text-ink'
                              }`}
                            >
                              {signal.title}
                            </h3>
                          </div>

                          <span
                            className={`inline-flex h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                              isActive
                                ? 'scale-125 bg-cyan shadow-[0_0_10px_#9ad7e4]'
                                : 'bg-white/20 group-hover:bg-blue/60'
                            }`}
                            aria-hidden="true"
                          />
                        </div>

                        <p
                          className={`mt-3 max-w-xl pl-8 text-sm leading-relaxed text-pretty transition-colors duration-300 sm:text-base ${
                            isActive ? 'text-ink/85' : 'text-mute'
                          }`}
                        >
                          {signal.text}
                        </p>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={reduce ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={reduce ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease }}
                              className="overflow-hidden pl-8"
                            >
                              <p className="pt-3 font-mono text-[11px] tracking-[0.2em] text-blue/90 uppercase">
                                {signal.spec}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </li>
                  </Reveal>
                )
              })}
            </ol>

            {/* Minimalist Monospace Telemetry Strip */}
            <Reveal delay={0.3}>
              <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-6">
                {about.telemetry.map((item) => (
                  <div key={item.label} className="sm:border-l sm:border-white/10 sm:pl-4 sm:first:border-l-0 sm:first:pl-0">
                    <dt className="font-mono text-[10px] tracking-[0.24em] text-mute uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium tracking-wide text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
