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
  const [formStatus, setFormStatus] = useState({ type: '', text: '' })
  const [submitting, setSubmitting] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied to clipboard.')
    } catch {
      setCopyStatus(`Copy unavailable. Email: ${email}`)
    }
  }

  async function sendMessage(event) {
    event.preventDefault()
    const formEl = event.currentTarget
    const form = new FormData(formEl)
    const replyEmail = String(form.get('replyEmail') || '').trim()
    const subject = String(form.get('subject') || '').trim()
    const message = String(form.get('message') || '').trim()

    if (profile.formEndpoint) {
      setSubmitting(true)
      setFormStatus({ type: '', text: '' })
      try {
        const res = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: replyEmail, subject, message }),
        })
        if (!res.ok) throw new Error('Submission failed')
        formEl.reset()
        setFormStatus({ type: 'success', text: 'Message sent successfully. Thank you for reaching out.' })
      } catch {
        setFormStatus({
          type: 'error',
          text: `Unable to send directly right now. You can email ${email} or use "Copy message".`,
        })
      } finally {
        setSubmitting(false)
      }
      return
    }

    const encodedSubject = encodeURIComponent(subject)
    const encodedBody = encodeURIComponent(`${message}\n\nReply to: ${replyEmail}`)
    window.location.href = `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`
    setFormStatus({
      type: 'info',
      text: `Opening your email client for ${email}. If no mail app opens, click "Copy email" or "Copy message".`,
    })
  }

  async function copyDraft(event) {
    const formEl = event.currentTarget.closest('form')
    if (!formEl) return
    const form = new FormData(formEl)
    const replyEmail = String(form.get('replyEmail') || '').trim()
    const subject = String(form.get('subject') || '').trim()
    const message = String(form.get('message') || '').trim()
    const draft = `To: ${email}\nSubject: ${subject || '(No subject)'}\nFrom: ${replyEmail || '(Not specified)'}\n\n${message}`
    try {
      await navigator.clipboard.writeText(draft)
      setFormStatus({ type: 'success', text: 'Message draft copied to clipboard.' })
    } catch {
      setFormStatus({ type: 'error', text: `Clipboard unavailable. Please email ${email} directly.` })
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 border-t border-white/[0.07] px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionMark index="07" label="Transmission" />
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.92] font-semibold tracking-[-0.045em] text-balance lg:col-span-8">
              Tell me what you are building.
            </h2>
            <p className="max-w-sm leading-relaxed text-mute lg:col-span-4">
              Open to MERN Stack and React Developer roles, collaborations, or project inquiries.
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
            <input name="subject" required maxLength={120} className="min-h-11 rounded-lg border border-white/15 bg-void/70 px-3 text-ink" placeholder="MERN Developer Opportunity" />
          </label>
          <label className="grid gap-2 text-sm text-mute sm:col-span-2">Message
            <textarea name="message" required minLength={10} maxLength={3000} rows={5} className="rounded-lg border border-white/15 bg-void/70 p-3 text-ink" placeholder="Tell me a little about the role, team, or project." />
          </label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-blue px-5 py-3 text-sm font-semibold text-void transition hover:bg-cyan disabled:opacity-60"
            >
              {submitting ? 'Sending...' : profile.formEndpoint ? 'Send message' : 'Open in email app'} <ArrowUpRight size={16} />
            </button>
            {!profile.formEndpoint && (
              <button
                type="button"
                onClick={copyDraft}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-ink transition-colors hover:border-blue/50 hover:bg-blue/10"
              >
                <Copy size={15} className="text-blue" />
                Copy message
              </button>
            )}
          </div>
          {formStatus.text ? (
            <p
              aria-live="polite"
              className={`text-xs leading-relaxed sm:col-span-2 ${
                formStatus.type === 'error' ? 'text-rose-400' : 'text-cyan'
              }`}
            >
              {formStatus.text}
            </p>
          ) : (
            <p className="text-xs leading-relaxed text-mute sm:col-span-2">
              Opens your default email app with your message prefilled, or use Copy message for webmail.
            </p>
          )}
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={profile.resume}
            download="Haarish-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-ink transition-colors hover:border-blue/50 hover:bg-blue/10"
          >
            Download resume
            <ArrowUpRight size={16} />
          </a>
          <p className="text-xs leading-relaxed text-mute">
            Or open <a className="underline underline-offset-4 hover:text-ink" href={profile.resume} target="_blank" rel="noreferrer">the resume PDF</a> in a new tab.
          </p>
        </div>
      </div>
    </section>
  )
}
