import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from './Reveal'
import SectionMark from './SectionMark'

function displayHandle(url) {
  try {
    const parsed = new URL(url)
    const parts = parsed.pathname.split('/').filter(Boolean)
    return parts[parts.length - 1] || parsed.hostname
  } catch {
    return url
  }
}

function Channel({ label, value, href, external }) {
  return (
    <div className="flex flex-col gap-3 border-b border-white/10 py-7 md:flex-row md:items-baseline md:justify-between">
      <span className="text-[11px] tracking-[0.28em] text-mute uppercase">{label}</span>
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer noopener' : undefined}
          className="inline-flex items-center gap-3 font-display text-3xl tracking-tight transition-colors hover:text-blue md:text-5xl"
        >
          <span className="break-all">{value}</span>
          <ArrowUpRight size={22} className="shrink-0" />
        </a>
      ) : (
        <span className="font-display text-3xl tracking-tight text-white/25 md:text-5xl">Not set</span>
      )}
    </div>
  )
}

export default function Contact() {
  const email = (profile.email || '').trim()
  const github = profile.github.trim()
  const linkedin = profile.linkedin.trim()
  const [copyStatus, setCopyStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied to clipboard.')
    } catch {
      setCopyStatus(`Copy unavailable. Email: ${email}`)
    }
  }

  function sendMessage(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(form.get('subject'))
    const message = encodeURIComponent(`${form.get('message')}\n\nReply to: ${form.get('replyEmail')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${message}`
  }

  return (
    <section id="contact" className="scroll-mt-20 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionMark index="05" label="Transmission" />
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.92] font-semibold tracking-[-0.045em] text-balance lg:col-span-8">
              Tell me what you are building.
            </h2>
            <p className="max-w-sm leading-relaxed text-mute lg:col-span-4">
              A product, a collaboration, or a question about the work. Send it on the channel you already use.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 border-t border-white/10">
          <div className="flex flex-col gap-3 border-b border-white/10 py-7 md:flex-row md:items-baseline md:justify-between">
            <span className="text-[11px] tracking-[0.28em] text-mute uppercase">Email</span>
            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${email}`} className="break-all font-display text-2xl tracking-tight transition-colors hover:text-blue sm:text-3xl md:text-5xl">{email}</a>
              <button type="button" onClick={copyEmail} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-mute transition-colors hover:border-blue/50 hover:text-ink" aria-label="Copy email address">
                {copyStatus.startsWith('Email copied') ? <Check size={15} /> : <Copy size={15} />} Copy email
              </button>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{copyStatus}</p>
          <p className="border-b border-white/10 pb-4 text-xs text-mute">Sample address: replace this email in <code className="text-ink/80">src/data/profile.js</code> before publishing.</p>
          <Channel label="GitHub" value={github ? displayHandle(github) : ''} href={github} external />
          <Channel
            label="LinkedIn"
            value={linkedin ? displayHandle(linkedin) : ''}
            href={linkedin}
            external
          />
        </div>

        <form onSubmit={sendMessage} className="mt-12 grid max-w-3xl gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:grid-cols-2 sm:p-7">
          <label className="grid gap-2 text-sm text-mute">Your email
            <input name="replyEmail" type="email" required autoComplete="email" className="min-h-11 rounded-lg border border-white/15 bg-void/70 px-3 text-ink" placeholder="you@example.com" />
          </label>
          <label className="grid gap-2 text-sm text-mute">Subject
            <input name="subject" required maxLength={120} className="min-h-11 rounded-lg border border-white/15 bg-void/70 px-3 text-ink" placeholder="Project collaboration" />
          </label>
          <label className="grid gap-2 text-sm text-mute sm:col-span-2">Message
            <textarea name="message" required minLength={10} maxLength={3000} rows={5} className="rounded-lg border border-white/15 bg-void/70 p-3 text-ink" placeholder="Tell me a little about what you are building." />
          </label>
          <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-blue px-5 py-3 text-sm font-semibold text-void transition hover:bg-cyan sm:col-span-2 sm:justify-self-start">
            Send message <ArrowUpRight size={16} />
          </button>
          <p className="text-xs leading-relaxed text-mute sm:col-span-2">The form validates your message and opens your email app to send it. No form service is required.</p>
        </form>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
          {email ? (
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center justify-center gap-3 border border-white/20 px-5 py-3.5 text-sm transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-void"
            >
              Start a transmission
              <ArrowUpRight size={16} />
            </a>
          ) : (
            <p className="max-w-md text-sm leading-relaxed text-mute">
              Add an email in the profile file and this becomes a direct line.
            </p>
          )}
          <a
            href={profile.resume}
            download="Haarish-Resume.pdf"
            className="inline-flex items-center gap-2 px-2 py-3 text-sm text-mute transition-colors hover:text-ink"
          >
            Download resume
            <ArrowUpRight size={16} />
          </a>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-mute">If the resume download does not start, open <a className="underline underline-offset-4 hover:text-ink" href={profile.resume} target="_blank" rel="noreferrer">the resume PDF</a> directly.</p>
      </div>
    </section>
  )
}
