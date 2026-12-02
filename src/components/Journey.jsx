import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { journey } from '../data/journey'
import Reveal from './Reveal'
import SectionMark from './SectionMark'

export default function Journey() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 60%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 })

  return (
    <section id="journey" ref={ref} className="scroll-mt-20 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionMark index="05" label="Trajectory" />
          <h2 className="max-w-3xl font-display text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">
            A path, not a résumé grid.
          </h2>
        </Reveal>

        <div className="relative mt-16 max-w-4xl">
          <div className="absolute top-2 bottom-2 left-[7px] w-px bg-white/10" aria-hidden="true" />
          <motion.div
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-blue"
            style={{ scaleY: reduce ? 1 : scaleY }}
            aria-hidden="true"
          />
          <ol>
            {journey.map((item, index) => (
              <Reveal key={item.phase} delay={index * 0.04}>
                <li className="grid grid-cols-[16px_1fr] gap-5 py-8 md:gap-8 md:py-12">
                  <span className="relative z-10 mt-1.5 h-4 w-4 rounded-full border border-blue bg-void" />
                  <div>
                    <p className="text-[11px] tracking-[0.26em] text-blue uppercase">
                      {item.phase}
                      <span className="mx-3 text-white/25">/</span>
                      {item.kicker}
                    </p>
                    <h3 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">{item.title}</h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-mute text-pretty">{item.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
