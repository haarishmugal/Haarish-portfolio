import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-mute">
          {profile.name}
          <span className="mx-2 text-white/20">/</span>
          {profile.role}
        </p>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-5 text-sm text-mute">
          <a href={profile.github} target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-ink">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-ink">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-ink">
            Email
          </a>
          <a href={profile.resume} download="Haarish-Resume.pdf" className="transition-colors hover:text-ink">
            Resume
          </a>
        </nav>

        <a href="#top" className="inline-flex items-center gap-2 self-start text-sm text-ink transition-colors hover:text-blue sm:self-auto">
          Back to top
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  )
}
