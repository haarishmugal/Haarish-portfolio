import { Award } from 'lucide-react'
import { certifications } from '../data/profile'
import Reveal from './Reveal'
import SectionMark from './SectionMark'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative scroll-mt-20 border-t border-white/[0.07] px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <SectionMark index="06" label="Credentials" />
              <h2 className="font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.96] font-semibold tracking-[-0.04em] text-ink">
                Certifications{' '}
                <span className="font-serif font-normal text-blue italic">&amp; Foundations</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-mute md:text-right sm:text-[15px]">
              Verified coursework across UX design, networking fundamentals, semantic HTML5, and prompt engineering listed on my resume.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-5 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.05}>
              <li className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#070a18]/75 p-6 backdrop-blur-md transition-colors duration-300 hover:border-blue/40 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
                      {cert.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue/25 bg-blue/10 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-blue uppercase">
                      <Award size={12} aria-hidden="true" />
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl leading-snug font-semibold tracking-tight text-ink sm:text-2xl">
                    {cert.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-mute">
                    {cert.summary}
                  </p>
                </div>

                <p className="mt-5 border-t border-white/[0.08] pt-4 font-mono text-[11px] tracking-[0.14em] text-ink/75 uppercase">
                  {cert.focus}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
