import { Download, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import useActiveSection from '../hooks/useActiveSection'

const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#journey', id: 'journey', label: 'Journey' },
  { href: '#certifications', id: 'certifications', label: 'Credentials' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

export default function Navigation() {
  const reduce = useReducedMotion()
  const activeSection = useActiveSection()
  const [mobileOpen, setMobileOpen] = useState(false)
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

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const normalizedActive = activeSection === 'github-activity' ? 'projects' : activeSection

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-30 border-b border-white/[0.06] bg-void/70 backdrop-blur-md"
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-5 md:px-10">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex shrink-0 items-center gap-3 text-sm font-medium tracking-[0.22em] text-ink uppercase"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-blue/40 bg-blue/10 font-display text-xs font-semibold text-blue transition-colors group-hover:border-violet/60 group-hover:text-ink">
            H
          </span>
          <span className="font-display text-xs tracking-[0.24em] text-ink/90 sm:tracking-[0.28em]">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="mx-auto flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-1">
            {NAV_LINKS.map((link) => {
              const isActive = normalizedActive === link.id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? 'bg-blue/15 text-ink'
                        : 'text-mute hover:bg-white/[0.05] hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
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
            className="hidden shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium tracking-wider text-ink/90 transition-all duration-300 hover:border-blue/50 hover:bg-blue/10 hover:text-ink sm:inline-flex"
          >
            <Download size={13} className="text-blue" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-ink transition-colors hover:border-blue/50 hover:bg-blue/10 lg:hidden"
          >
            {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-void/95 backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-[1440px] px-5 py-4">
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {NAV_LINKS.map((link) => {
                  const isActive = normalizedActive === link.id
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`block rounded-xl border px-3.5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                          isActive
                            ? 'border-blue/40 bg-blue/12 text-ink'
                            : 'border-white/10 bg-white/[0.025] text-mute hover:border-blue/35 hover:text-ink'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
              <a
                href={profile.resume}
                download="Haarish-Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue/35 bg-blue/10 px-4 py-2.5 text-xs font-semibold tracking-wider text-ink uppercase sm:hidden"
              >
                <Download size={14} className="text-blue" />
                <span>Download Resume</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
