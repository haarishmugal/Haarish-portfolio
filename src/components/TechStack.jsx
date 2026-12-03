import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { stack, stackLayers, supportingPractices } from '../data/stack'
import Reveal from './Reveal'
import SectionMark from './SectionMark'

const ease = [0.22, 1, 0.36, 1]

const ACCENT_STYLES = {
  cyan: {
    ring: 'border-cyan/75',
    glow: 'shadow-[0_0_26px_rgba(154,215,228,0.28)]',
    text: 'text-cyan',
    dot: 'bg-cyan',
  },
  blue: {
    ring: 'border-blue/80',
    glow: 'shadow-[0_0_26px_rgba(124,155,255,0.3)]',
    text: 'text-blue',
    dot: 'bg-blue',
  },
  violet: {
    ring: 'border-violet/80',
    glow: 'shadow-[0_0_26px_rgba(139,92,246,0.3)]',
    text: 'text-violet',
    dot: 'bg-violet',
  },
}

function SkillGlyph({ id, className = 'h-4 w-4' }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 16V8l8.2 10.5M15.5 8v4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M7.5 10.5h4.5M9.75 10.5V17" strokeLinecap="round" />
          <path d="M17 11c-.4-.4-1-.6-1.6-.5-.8.1-1.3.7-1.2 1.4.2 1.1 2.8.9 2.8 2.4 0 .9-.8 1.5-1.9 1.5-.7 0-1.3-.3-1.7-.8" strokeLinecap="round" />
        </svg>
      )
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M10 10v4.5a1.5 1.5 0 0 1-3 0" strokeLinecap="round" />
          <path d="M16.5 10.5c-.4-.4-1-.6-1.6-.5-.8.1-1.3.7-1.2 1.4.2 1.2 2.9.9 2.9 2.5 0 1-.8 1.6-1.9 1.6-.8 0-1.4-.3-1.8-.8" strokeLinecap="round" />
        </svg>
      )
    case 'htmlcss':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="m5 3 1.5 17L12 22l5.5-2L19 3H5Z" strokeLinejoin="round" />
          <path d="M8 7h8l-.5 4H9m.3 3H16l-.4 4-3.6 1-3.6-1-.2-2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'router':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.2" />
          <circle cx="18.5" cy="6.5" r="2.2" />
          <circle cx="18.5" cy="17.5" r="2.2" />
          <path d="M7.7 11.2 16.3 7.3M7.7 12.8l8.6 3.9" strokeLinecap="round" />
        </svg>
      )
    case 'jwt':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="4" y="10" width="16" height="10" rx="2.5" />
          <path d="M8 10V7.5a4 4 0 0 1 8 0V10" strokeLinecap="round" />
          <circle cx="12" cy="15" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="m9 15 6-6m-4.5 0H15v4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      )
    case 'express':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M4 8h8M4 12h6M4 16h8" strokeLinecap="round" />
          <path d="m14 8 6 8M20 8l-6 8" strokeLinecap="round" />
        </svg>
      )
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 3c3.5 3.6 5.2 6.8 5.2 10.1 0 3-2 5.4-5.2 6.7-3.2-1.3-5.2-3.7-5.2-6.7C6.8 9.8 8.5 6.6 12 3Z" strokeLinejoin="round" />
          <path d="M12 7v14" strokeLinecap="round" />
        </svg>
      )
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M4.5 10.5c1-2.5 2.7-3.6 5-3.3 2.5.3 3.2 2.4 5 2.8 1.6.3 3-.4 4-2" strokeLinecap="round" />
          <path d="M5.5 15.8c1-2.5 2.7-3.6 5-3.3 2.5.3 3.2 2.4 5 2.8 1.6.3 3-.4 4-2" strokeLinecap="round" />
        </svg>
      )
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="7" cy="6.5" r="2" />
          <circle cx="7" cy="17.5" r="2" />
          <circle cx="17" cy="10.5" r="2" />
          <path d="M7 8.5v7M7 8.5c0 2.5 2.5 2 8 2" strokeLinecap="round" />
        </svg>
      )
    case 'restapi':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8.5 6h7M7.3 8l3.4 7.7m5.9-7.7L13.2 16" strokeLinecap="round" />
        </svg>
      )
  }
}

function SkillNode({ item, active, connected, dimmed, onSelect, className = '' }) {
  const selected = active.name === item.name
  const accent = ACCENT_STYLES[item.accent] || ACCENT_STYLES.blue

  return (
    <button
      type="button"
      onMouseEnter={() => onSelect(item)}
      onFocus={() => onSelect(item)}
      onClick={() => onSelect(item)}
      aria-pressed={selected}
      className={`group relative inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-sm whitespace-nowrap backdrop-blur-md transition-all duration-300 ${
        selected
          ? `${accent.ring} ${accent.glow} scale-105 bg-cosmos/95 text-ink`
          : connected
            ? 'border-blue/45 bg-cosmos/85 text-ink shadow-[0_0_16px_rgba(124,155,255,0.14)]'
            : 'border-white/15 bg-[#070912]/85 text-ink/85 hover:border-white/40 hover:text-ink'
      } ${dimmed && !selected ? 'opacity-30 scale-95' : 'opacity-100'} ${className}`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
          selected
            ? `border-white/25 bg-white/[0.08] ${accent.text}`
            : connected
              ? 'border-blue/35 bg-blue/10 text-blue'
              : 'border-white/10 bg-white/[0.03] text-mute group-hover:text-ink'
        }`}
      >
        <SkillGlyph id={item.id} className="h-3.5 w-3.5" />
      </span>
      <span className="font-medium tracking-tight">{item.name}</span>
      {(selected || connected) && (
        <span
          className={`h-1.5 w-1.5 rounded-full transition-transform ${
            selected ? `${accent.dot} scale-110` : 'bg-blue/70'
          }`}
          aria-hidden="true"
        />
      )}
    </button>
  )
}

function CoreInspector({ active, onSelectByName, compact = false }) {
  const reduce = useReducedMotion()
  const accent = ACCENT_STYLES[active.accent] || ACCENT_STYLES.blue

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={active.id}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: 0.24, ease }}
        className="flex flex-col items-center text-center"
      >
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-cosmos/90 ${accent.text} ${accent.glow}`}
        >
          <SkillGlyph id={active.id} className="h-5 w-5" />
        </div>

        <p className={`mt-3 font-mono text-[10px] tracking-[0.26em] uppercase ${accent.text}`}>
          {active.layer} // {active.role}
        </p>

        <h3 className={`mt-1.5 font-display font-semibold tracking-tight text-ink ${compact ? 'text-2xl' : 'text-2xl lg:text-3xl'}`}>
          {active.name}
        </h3>

        <p className="mt-2.5 max-w-[260px] text-xs leading-relaxed text-mute sm:text-sm">
          {active.note}
        </p>

        {active.pairsWith?.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
            <span className="mr-1 font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase">
              Synergy
            </span>
            {active.pairsWith.map((partner) => (
              <button
                key={partner}
                type="button"
                onClick={() => onSelectByName(partner)}
                className="rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-ink/80 transition-colors hover:border-blue/55 hover:bg-blue/10 hover:text-ink"
              >
                {partner}
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

function OrbitConstellation({ items, active, filter, onSelect, onSelectByName }) {
  const rootRef = useRef(null)
  const nodesRef = useRef([])
  const linesRef = useRef([])
  const innerTrackRef = useRef(null)
  const outerTrackRef = useRef(null)
  const innerDashRef = useRef(null)
  const coordsRef = useRef(items.map(() => ({ x: 0, y: 0 })))

  const [manualPause, setManualPause] = useState(false)
  const [hoverPaused, setHoverPaused] = useState(false)
  const pausedRef = useRef(false)
  const visibleRef = useRef(true)
  const activeRef = useRef(active)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    pausedRef.current = manualPause || hoverPaused
  }, [manualPause, hoverPaused])

  const connectedIndices = useMemo(() => {
    const partners = new Set(active.pairsWith || [])
    return items
      .map((item, idx) => (partners.has(item.name) ? idx : -1))
      .filter((idx) => idx !== -1)
  }, [active, items])

  useLayoutEffect(() => {
    const clock = { value: 0, last: 0 }
    let frame = 0

    const place = (now) => {
      if (now) {
        if (!clock.last) clock.last = now
        const delta = Math.min(now - clock.last, 64)
        clock.last = now
        if (visibleRef.current && !pausedRef.current) {
          clock.value += delta
        }
      }

      const rect = rootRef.current?.getBoundingClientRect()
      if (!rect || rect.width === 0 || rect.height === 0) return

      const cx = rect.width / 2
      const cy = rect.height / 2

      // Clamp radii to container geometry so nodes never clip on tablet widths
      const outerRx = Math.min(rect.width * 0.41, Math.max(220, rect.width * 0.5 - 74))
      const outerRy = Math.min(rect.height * 0.37, Math.max(170, rect.height * 0.5 - 46))
      const innerRx = Math.max(152, outerRx * 0.6)
      const innerRy = Math.max(124, outerRy * 0.6)

      if (innerTrackRef.current) {
        innerTrackRef.current.setAttribute('cx', String(cx))
        innerTrackRef.current.setAttribute('cy', String(cy))
        innerTrackRef.current.setAttribute('rx', String(innerRx))
        innerTrackRef.current.setAttribute('ry', String(innerRy))
      }
      if (outerTrackRef.current) {
        outerTrackRef.current.setAttribute('cx', String(cx))
        outerTrackRef.current.setAttribute('cy', String(cy))
        outerTrackRef.current.setAttribute('rx', String(outerRx))
        outerTrackRef.current.setAttribute('ry', String(outerRy))
      }
      if (innerDashRef.current) {
        innerDashRef.current.setAttribute('cx', String(cx))
        innerDashRef.current.setAttribute('cy', String(cy))
        innerDashRef.current.setAttribute('rx', String((innerRx + outerRx) * 0.5))
        innerDashRef.current.setAttribute('ry', String((innerRy + outerRy) * 0.5))
      }

      const innerCount = Math.min(5, Math.max(3, Math.floor(items.length * 0.42)))
      const outerCount = Math.max(0, items.length - innerCount)
      const rings = [
        { rx: innerRx, ry: innerRy, duration: 38000, count: innerCount, start: 0, dir: 1 },
        { rx: outerRx, ry: outerRy, duration: 54000, count: outerCount, start: innerCount, dir: -1 },
      ]

      rings.forEach((ring) => {
        for (let i = 0; i < ring.count; i += 1) {
          const idx = ring.start + i
          const node = nodesRef.current[idx]
          const angle =
            ring.dir * (clock.value / ring.duration) * Math.PI * 2 +
            (i / ring.count) * Math.PI * 2 -
            Math.PI / 4
          const x = Math.cos(angle) * ring.rx
          const y = Math.sin(angle) * ring.ry
          coordsRef.current[idx] = { x, y }
          if (node) {
            node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0)`
          }
        }
      })

      // Update live constellation beams between the active skill and its synergy partners
      const currentActive = activeRef.current
      const activeIdx = items.findIndex((item) => item.name === currentActive.name)
      const partners = new Set(currentActive.pairsWith || [])
      let lineSlot = 0

      if (activeIdx !== -1) {
        const origin = coordsRef.current[activeIdx]
        items.forEach((item, idx) => {
          if (!partners.has(item.name)) return
          const line = linesRef.current[lineSlot]
          lineSlot += 1
          if (!line) return
          const dest = coordsRef.current[idx]
          line.setAttribute('x1', String(cx + origin.x))
          line.setAttribute('y1', String(cy + origin.y))
          line.setAttribute('x2', String(cx + dest.x))
          line.setAttribute('y2', String(cy + dest.y))
          line.style.opacity = '1'
        })
      }

      for (let i = lineSlot; i < linesRef.current.length; i += 1) {
        const line = linesRef.current[i]
        if (line) line.style.opacity = '0'
      }
    }

    const tick = (now) => {
      place(now)
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting
      },
      { threshold: 0.05 },
    )

    const resizeObserver = new ResizeObserver(() => place(0))
    if (rootRef.current) {
      observer.observe(rootRef.current)
      resizeObserver.observe(rootRef.current)
    }

    place(0)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
    }
  }, [items])

  return (
    <div
      ref={rootRef}
      className="relative mt-12 hidden h-[640px] select-none md:block lg:h-[680px]"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      {/* Ambient orbital glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(124,155,255,0.16) 0%, rgba(139,92,246,0.12) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Exact-pixel SVG orbital tracks & live synergy beams */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <ellipse
          ref={innerTrackRef}
          cx="50%"
          cy="50%"
          rx="200"
          ry="150"
          fill="none"
          stroke="rgba(154, 215, 228, 0.14)"
          strokeWidth="1"
        />
        <ellipse
          ref={innerDashRef}
          cx="50%"
          cy="50%"
          rx="270"
          ry="200"
          fill="none"
          stroke="rgba(124, 155, 255, 0.09)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        <ellipse
          ref={outerTrackRef}
          cx="50%"
          cy="50%"
          rx="340"
          ry="240"
          fill="none"
          stroke="rgba(139, 92, 246, 0.16)"
          strokeWidth="1"
        />

        {/* Dynamic synergy beams */}
        {[0, 1, 2, 3, 4].map((slot) => (
          <line
            key={slot}
            ref={(el) => {
              linesRef.current[slot] = el
            }}
            x1="0"
            y1="0"
            x2="0"
            y2="0"
            stroke="rgba(154, 215, 228, 0.36)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            style={{ opacity: 0, transition: 'opacity 250ms ease' }}
          />
        ))}
      </svg>

      {/* Central Holographic Core Readout */}
      <div className="absolute top-1/2 left-1/2 z-30 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full px-5 py-6">
        <div
          className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-void/80 blur-xl"
          aria-hidden="true"
        />
        <CoreInspector active={active} onSelectByName={onSelectByName} />
      </div>

      {/* Orbiting Skill Nodes */}
      {items.map((item, index) => {
        const isConnected = connectedIndices.includes(index)
        const dimmed = filter !== 'All' && item.layer !== filter
        return (
          <div
            key={item.id}
            ref={(node) => {
              nodesRef.current[index] = node
            }}
            className={`absolute top-1/2 left-1/2 ${
              active.name === item.name ? 'z-30' : 'z-20'
            }`}
          >
            <SkillNode
              item={item}
              active={active}
              connected={isConnected}
              dimmed={dimmed}
              onSelect={onSelect}
            />
          </div>
        )
      })}

      {/* Orbit Status & Manual Pause Control */}
      <div className="absolute right-0 bottom-2 z-30 flex items-center gap-3">
        <span className="font-mono text-[10px] tracking-[0.22em] text-mute uppercase">
          Orbit // {manualPause || hoverPaused ? 'Paused' : 'Live'}
        </span>
        <button
          type="button"
          onClick={() => setManualPause((prev) => !prev)}
          aria-label={manualPause ? 'Resume orbital motion' : 'Pause orbital motion'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-mute transition-colors hover:border-blue/55 hover:bg-blue/10 hover:text-ink"
        >
          {manualPause ? <Play size={12} /> : <Pause size={12} />}
        </button>
      </div>
    </div>
  )
}

export default function TechStack() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(stack[0])
  const [filter, setFilter] = useState('All')

  const handleFilterChange = (layer) => {
    setFilter(layer)
    if (layer !== 'All' && active.layer !== layer) {
      const firstMatch = stack.find((item) => item.layer === layer)
      if (firstMatch) setActive(firstMatch)
    }
  }

  const handleSelectByName = (name) => {
    const match = stack.find((item) => item.name === name)
    if (match) {
      setActive(match)
      if (filter !== 'All' && match.layer !== filter) {
        setFilter('All')
      }
    }
  }

  const visiblePartners = new Set(active.pairsWith || [])

  return (
    <section id="skills" className="relative scroll-mt-20 overflow-x-clip px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionMark index="02" label="Instruments" />

          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-[clamp(2.35rem,4.6vw,4.3rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance md:col-span-7">
              A constellation of{' '}
              <span className="bg-gradient-to-r from-ink via-blue to-violet bg-clip-text font-serif font-normal text-transparent italic">
                reliable
              </span>{' '}
              tools.
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-mute sm:text-base md:col-span-5 md:justify-self-end">
              Hover, focus, or filter any orbit to inspect how each technology connects across my full-stack architecture.
            </p>
          </div>
        </Reveal>

        {/* Interactive Stratum Filter Bar */}
        <Reveal delay={0.1}>
          <div
            className="mt-10 flex flex-wrap items-center gap-2 border-y border-white/10 py-4"
            role="group"
            aria-label="Filter skills by architectural layer"
          >
            <span className="mr-2 font-mono text-[10px] tracking-[0.24em] text-mute uppercase">
              Stratum
            </span>
            {stackLayers.map((layer) => {
              const selected = filter === layer
              return (
                <button
                  key={layer}
                  type="button"
                  onClick={() => handleFilterChange(layer)}
                  aria-pressed={selected}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs tracking-wide transition-colors ${
                    selected ? 'text-ink' : 'text-mute hover:text-ink'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="stack-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-blue/50 bg-blue/12"
                      aria-hidden="true"
                    />
                  )}
                  {layer}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Desktop Interactive Orbital Constellation */}
        {!reduce && (
          <OrbitConstellation
            items={stack}
            active={active}
            filter={filter}
            onSelect={setActive}
            onSelectByName={handleSelectByName}
          />
        )}

        {/* Mobile & Reduced-Motion Interactive Constellation Stage */}
        <div className={reduce ? 'mt-12 block' : 'mt-10 block md:hidden'}>
          {/* Focused Orbital Stage */}
          <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_center,rgba(124,155,255,0.09),transparent_68%)] px-4 py-8">
            <svg
              viewBox="0 0 280 280"
              className="pointer-events-none absolute h-64 w-64 opacity-45"
              aria-hidden="true"
            >
              <circle cx="140" cy="140" r="120" fill="none" stroke="rgba(139,92,246,0.3)" strokeDasharray="3 7" />
              <circle cx="140" cy="140" r="88" fill="none" stroke="rgba(124,155,255,0.28)" />
            </svg>
            <CoreInspector active={active} onSelectByName={handleSelectByName} compact />
          </div>

          {/* Flowing Constellation Cluster */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {stack.map((item) => {
              const isConnected = visiblePartners.has(item.name)
              const dimmed = filter !== 'All' && item.layer !== filter
              return (
                <SkillNode
                  key={item.id}
                  item={item}
                  active={active}
                  connected={isConnected}
                  dimmed={dimmed}
                  onSelect={setActive}
                />
              )
            })}
          </div>
        </div>

        {/* Supporting Practices & Foundations */}
        <Reveal delay={0.14}>
          <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-white/10 pt-7">
            <span className="mr-2 font-mono text-[10px] tracking-[0.24em] text-mute uppercase">
              Supporting Practices
            </span>
            {supportingPractices.map((practice) => (
              <span
                key={practice}
                className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 font-mono text-[11px] text-ink/80"
              >
                {practice}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
