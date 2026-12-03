import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Command, Download, FolderGit2, Mail, Moon, Search } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

function GithubIcon() {
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.74 2.4 3.42 1.67.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.3-2.62 5.23-5.12 5.5.4.34.75 1 .75 2.02v3c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
}

function LinkedinIcon() {
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.98H4.96V9.42h2.97v9.56ZM6.44 8.12a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.54 10.86h-2.97v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.7V9.42h2.85v1.3h.04c.4-.75 1.37-1.55 2.82-1.55 3.02 0 3.58 1.99 3.58 4.58v5.23Z" /></svg>
}

const sectionActions = [
  ['#top', 'Home'],
  ['#about', 'About'],
  ['#skills', 'Skills'],
  ['#projects', 'Projects'],
  ['#github-activity', 'GitHub Activity'],
  ['#journey', 'Journey'],
  ['#certifications', 'Certifications'],
  ['#contact', 'Contact'],
]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [status, setStatus] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      } else if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    const onOpen = () => setOpen(true)
    window.addEventListener('portfolio:open-palette', onOpen)
    return () => { window.removeEventListener('keydown', onKeyDown); window.removeEventListener('portfolio:open-palette', onOpen) }
  }, [])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
      return undefined
    }
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    return () => { document.body.style.overflow = oldOverflow }
  }, [open])

  const actions = useMemo(() => [
    ...projects.map((project) => ({
      label: `Case Study: ${project.title}`,
      detail: project.subtitle,
      icon: FolderGit2,
      run: () => {
        setOpen(false)
        window.location.hash = 'projects'
        window.dispatchEvent(new CustomEvent('portfolio:open-project', { detail: project.id }))
      },
    })),
    ...sectionActions.map(([href, label]) => ({
      label: `Go to ${label}`,
      detail: 'Navigate to section',
      icon: ArrowUpRight,
      run: () => { window.location.hash = href.slice(1); setOpen(false) },
    })),
    { label: 'Toggle theme', detail: 'Switch dark or light appearance', icon: Moon, run: () => { window.dispatchEvent(new Event('portfolio:toggle-theme')); setOpen(false) } },
    { label: 'Copy email', detail: profile.email, icon: Mail, run: async () => { try { await navigator.clipboard.writeText(profile.email); setStatus('Email copied to clipboard.') } catch { setStatus(`Copy unavailable. Email: ${profile.email}`) } } },
    { label: 'Open GitHub', detail: 'github.com/haarishmugal', icon: GithubIcon, run: () => window.open('https://github.com/haarishmugal', '_blank', 'noopener,noreferrer') },
    { label: 'Open LinkedIn', detail: 'LinkedIn profile', icon: LinkedinIcon, run: () => window.open(profile.linkedin, '_blank', 'noopener,noreferrer') },
    { label: 'Open Resume', detail: 'View resume PDF', icon: Download, run: () => window.open(profile.resume, '_blank', 'noopener,noreferrer') },
  ], [])

  const filtered = useMemo(
    () => actions.filter((action) => `${action.label} ${action.detail}`.toLowerCase().includes(query.trim().toLowerCase())),
    [actions, query],
  )

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleInputKeyDown = (event) => {
    if (!filtered.length) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filtered.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      filtered[activeIndex]?.run()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false) }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-title"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-void shadow-2xl"
            initial={{ y: -12, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -8, scale: 0.98 }}
          >
            <h2 id="command-title" className="sr-only">Command palette</h2>
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search size={17} className="shrink-0 text-mute" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search projects, sections, and actions..."
                className="h-14 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-mute"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-white/15 px-2 py-1 font-mono text-[10px] text-mute">ESC</kbd>
            </div>
            <ul className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.map(({ label, detail, icon: Icon, run }, index) => (
                <li key={label}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={run}
                    className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                      index === activeIndex ? 'bg-blue/15' : 'hover:bg-white/[0.06]'
                    }`}
                  >
                    <Icon size={16} className="shrink-0 text-blue" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-ink">{label}</span>
                      <span className="block truncate text-xs text-mute">{detail}</span>
                    </span>
                  </button>
                </li>
              ))}
              {!filtered.length && <li className="p-6 text-center text-sm text-mute">No matching actions.</li>}
            </ul>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-[11px] text-mute">
              <span aria-live="polite">{status || 'Use ↑ ↓ and Enter to jump quickly'}</span>
              <span className="inline-flex items-center gap-1"><Command size={12} /> Ctrl / Cmd + K</span>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
