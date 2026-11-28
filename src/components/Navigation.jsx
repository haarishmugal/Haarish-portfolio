import { Download, Moon, Search, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
]

export default function Navigation() {
  const reduce = useReducedMotion()
  const [theme, setTheme] = useState(() => {
    let saved = null
    try {
      saved = window.localStorage.getItem('portfolio-theme')
    } catch {
      // Theme selection still works when browser storage is unavailable.
    }
    return saved || document.documentElement.dataset.theme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      window.localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Keep the selected theme for this page session when storage is blocked.
    }
  }, [theme])

  useEffect(() => {
    const toggle = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')
    window.addEventListener('portfolio:toggle-theme', toggle)
    return () => window.removeEventListener('portfolio:toggle-theme', toggle)
  }, [])

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-30 border-b border-white/[0.06] bg-void/55 backdrop-blur-md"
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <div className="flex shrink-0 items-center gap-2">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 text-sm font-medium tracking-[0.22em] text-ink uppercase"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-blue/40 bg-blue/10 font-display text-xs font-semibold text-blue transition-colors group-hover:border-violet/60 group-hover:text-ink">
            H
          </span>
          <span className="font-display text-xs tracking-[0.28em] text-ink/90">
            {profile.name}
          </span>
        </a>
        </div>

        <nav aria-label="Primary" className="min-w-0 flex-1 overflow-x-auto px-2 md:flex-none md:overflow-visible">
          <ul className="mx-auto flex w-max items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-1 md:gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block rounded-full px-2.5 py-1.5 text-[9px] font-medium tracking-[0.12em] text-mute uppercase transition-colors hover:bg-white/[0.05] hover:text-ink sm:px-3 sm:text-[10px] md:px-3.5 md:text-[11px]">
                {link.label}
              </a>
            </li>
          ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event('portfolio:open-palette'))}
          aria-label="Open command palette (Ctrl or Cmd plus K)"
          title="Command palette · Ctrl/Cmd+K"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-ink transition-colors hover:border-blue/50 hover:bg-blue/10"
        >
          <Search size={15} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-ink transition-colors hover:border-blue/50 hover:bg-blue/10"
        >
          {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
        </button>

        <a
          href={profile.resume}
          download="Haarish-Resume.pdf"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium tracking-wider text-ink/90 transition-all duration-300 hover:border-blue/50 hover:bg-blue/10 hover:text-ink sm:px-3.5"
        >
          <Download size={13} className="text-blue" />
          <span className="hidden sm:inline">Resume</span>
        </a>
      </div>
    </motion.header>
  )
}
