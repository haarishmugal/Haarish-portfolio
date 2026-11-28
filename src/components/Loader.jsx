import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function statusFor(progress) {
  if (progress >= 100) return 'Ready'
  if (progress >= 70) return 'Aligning the view'
  if (progress >= 32) return 'Charting the field'
  return 'Establishing link'
}

export default function Loader({ onComplete }) {
  const reduce = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    let frame = 0
    let exitTimer = 0
    let doneTimer = 0
    const start = performance.now()
    const duration = reduce ? 280 : 2600

    const step = (now) => {
      const ratio = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - ratio) ** 3
      setProgress(Math.round(eased * 100))
      if (ratio < 1) {
        frame = requestAnimationFrame(step)
        return
      }
      exitTimer = window.setTimeout(() => setExiting(true), reduce ? 40 : 380)
      doneTimer = window.setTimeout(onComplete, reduce ? 180 : 1120)
    }

    frame = requestAnimationFrame(step)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
      document.body.style.overflow = previous
    }
  }, [onComplete, reduce])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-void text-ink"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      aria-label="Loading portfolio"
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: reduce ? 0.15 : 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="pointer-events-none absolute left-6 top-6 h-8 w-8 border-l border-t border-white/25 md:left-10 md:top-10" />
      <span className="pointer-events-none absolute right-6 top-6 h-8 w-8 border-r border-t border-white/25 md:right-10 md:top-10" />
      <span className="pointer-events-none absolute bottom-6 left-6 h-8 w-8 border-b border-l border-white/25 md:bottom-10 md:left-10" />
      <span className="pointer-events-none absolute bottom-6 right-6 h-8 w-8 border-b border-r border-white/25 md:bottom-10 md:right-10" />

      <div className="flex flex-col items-center">
        <p className="mb-8 text-[11px] uppercase tracking-[0.38em] text-mute">Haarish</p>
        <div className="relative h-40 w-40">
          <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
            <circle
              className="orbit-dash"
              cx="60"
              cy="60"
              r="40"
              fill="none"
              stroke="rgba(154, 215, 228, 0.55)"
              strokeWidth="0.6"
              strokeDasharray="2 7"
            />
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="#7c9bff"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE - (CIRCUMFERENCE * progress) / 100}
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-4xl tabular-nums tracking-tight">{progress}</span>
          </div>
        </div>
        <p className="mt-8 min-h-5 text-[11px] uppercase tracking-[0.32em] text-mute">
          {statusFor(progress)}
        </p>
      </div>
    </motion.div>
  )
}
