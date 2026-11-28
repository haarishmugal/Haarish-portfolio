import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-mute">
          {profile.name}
          <span className="mx-2 text-white/20">/</span>
          {profile.role}
        </p>
        <a href="#top" className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-blue">
          Back to top
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  )
}
