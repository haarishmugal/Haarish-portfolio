import { useEffect, useState } from 'react'
import { ArrowUpRight, ExternalLink, GitFork, Globe, Star } from 'lucide-react'
import Reveal from './Reveal'
import SectionMark from './SectionMark'

const USER = 'haarishmugal'
const PROFILE_URL = `https://api.github.com/users/${USER}`
const REPOS_URL = `${PROFILE_URL}/repos?per_page=100&sort=updated`
const CACHE_KEY = `github-snapshot-v3-${USER}`
const CACHE_TTL = 30 * 60 * 1000

const REPO_SUMMARIES = {
  ecotrack:
    'Smart Online Garbage Collection System (MERN + Leaflet + Recharts) with SLA dispatch and proof uploads.',
  'Zainab-seafoods':
    'B2B frozen seafood export platform built with Next.js, TypeScript, and quote inquiry APIs.',
  mobilex:
    'Responsive mobile accessories storefront with Vercel serverless order pricing and Razorpay verification.',
  'Haarish-portfolio':
    'Interactive developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Three.js.',
}

const FALLBACK_SNAPSHOT = {
  publicRepos: 5,
  followers: 0,
  recent: [
    {
      name: 'ecotrack',
      description: REPO_SUMMARIES.ecotrack,
      html_url: 'https://github.com/haarishmugal/ecotrack',
      homepage: 'https://wastecollection.vercel.app',
      stars: 1,
      forks: 0,
      language: 'JavaScript',
      pushed_at: '2026-12-03T23:50:54Z',
    },
    {
      name: 'Zainab-seafoods',
      description: REPO_SUMMARIES['Zainab-seafoods'],
      html_url: 'https://github.com/haarishmugal/Zainab-seafoods',
      homepage: 'https://zainabseafoods.vercel.app',
      stars: 1,
      forks: 0,
      language: 'TypeScript',
      pushed_at: '2026-12-03T22:10:57Z',
    },
    {
      name: 'Haarish-portfolio',
      description: REPO_SUMMARIES['Haarish-portfolio'],
      html_url: 'https://github.com/haarishmugal/Haarish-portfolio',
      homepage: 'https://haarish-portfolio-nine.vercel.app',
      stars: 1,
      forks: 0,
      language: 'JavaScript',
      pushed_at: '2026-12-03T22:44:07Z',
    },
    {
      name: 'mobilex',
      description: REPO_SUMMARIES.mobilex,
      html_url: 'https://github.com/haarishmugal/mobilex',
      homepage: 'https://mobilex-pi.vercel.app',
      stars: 1,
      forks: 0,
      language: 'JavaScript',
      pushed_at: '2026-12-02T21:56:56Z',
    },
  ],
}

function GithubIcon({ className = 'h-4 w-4' }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.74 2.4 3.42 1.67.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.3-2.62 5.23-5.12 5.5.4.34.75 1 .75 2.02v3c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
}

function readCache() {
  try {
    const value = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')
    return value?.data ? value : null
  } catch {
    return null
  }
}

function saveCache(data) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ data, savedAt: Date.now() })) } catch { /* Storage is optional. */ }
}

function formatDate(iso) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
  } catch {
    return ''
  }
}

export default function GitHubSnapshot() {
  const [snapshot, setSnapshot] = useState(() => readCache()?.data || FALLBACK_SNAPSHOT)
  const [mode, setMode] = useState(() => readCache() ? 'cached' : 'loading')

  useEffect(() => {
    let cancelled = false
    const cached = readCache()
    if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
      setMode('cached')
      return undefined
    }
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 7000)

    async function load() {
      try {
        const headers = { Accept: 'application/vnd.github+json' }
        const [profileResponse, reposResponse] = await Promise.all([
          fetch(PROFILE_URL, { headers, signal: controller.signal }),
          fetch(REPOS_URL, { headers, signal: controller.signal }),
        ])
        if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub API unavailable')
        const [profile, repositories] = await Promise.all([profileResponse.json(), reposResponse.json()])
        const recent = repositories
          .filter((repo) => !repo.fork && repo.name.toLowerCase() !== USER.toLowerCase())
          .sort((a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at))
          .slice(0, 4)
          .map(({ name, description, html_url, homepage, stargazers_count, forks_count, language, pushed_at, updated_at }) => ({
            name,
            description: description && description !== 'mobile-accessories-store' ? description : REPO_SUMMARIES[name] || description,
            html_url,
            homepage: homepage || '',
            stars: stargazers_count,
            forks: forks_count,
            language,
            pushed_at: pushed_at || updated_at,
          }))
        const data = { publicRepos: profile.public_repos, followers: profile.followers, recent }
        if (!cancelled) {
          setSnapshot(data)
          setMode('live')
          saveCache(data)
        }
      } catch {
        if (!cancelled) {
          setSnapshot(cached?.data || FALLBACK_SNAPSHOT)
          setMode(cached ? 'cached' : 'offline')
        }
      } finally {
        window.clearTimeout(timeout)
      }
    }

    load()
    return () => { cancelled = true; controller.abort(); window.clearTimeout(timeout) }
  }, [])

  const liveDeployments = snapshot.recent?.filter((repo) => Boolean(repo.homepage)).length || 0

  return (
    <section id="github-activity" className="scroll-mt-20 border-t border-white/[0.07] px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionMark index="04" label="Open Source Activity" />
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.8rem)] font-semibold tracking-[-0.04em] text-ink">
                GitHub <span className="font-serif font-normal text-blue italic">Snapshot</span>
              </h2>
            </div>
            <a href={`https://github.com/${USER}`} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-white/15 px-4 py-2 text-sm text-ink transition hover:border-blue/50 md:self-auto">
              @{USER}
              <ExternalLink size={14} />
            </a>
          </div>
        </Reveal>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-7 md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-xs tracking-wide text-mute">
              <GithubIcon className="h-4 w-4 text-blue" /> Public repositories &amp; deployments
            </div>
            <p className="text-xs text-mute" aria-live="polite">
              {mode === 'live'
                ? 'Synced live from GitHub'
                : mode === 'cached'
                  ? `Showing cached snapshot${readCache()?.savedAt ? ` from ${new Date(readCache().savedAt).toLocaleDateString()}` : ''}`
                  : mode === 'offline'
                    ? 'Showing verified snapshot · GitHub API unreachable'
                    : 'Syncing live GitHub data…'}
            </p>
          </div>

          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-void/40 p-4">
              <dt className="text-xs text-mute">Public repositories</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-ink">{snapshot.publicRepos}</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-void/40 p-4">
              <dt className="text-xs text-mute">Live Vercel deployments</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-ink">{liveDeployments}</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-void/40 p-4">
              <dt className="text-xs text-mute">Followers</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-ink">{snapshot.followers}</dd>
            </div>
          </dl>

          {snapshot.recent?.length > 0 && (
            <div className="mt-7">
              <h3 className="font-display text-lg font-semibold text-ink">Active code repositories</h3>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {snapshot.recent.map((repo) => (
                  <li key={repo.name} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-void/30 p-4 transition-colors hover:border-blue/35">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <a href={repo.html_url} target="_blank" rel="noreferrer noopener" className="font-medium text-ink hover:text-blue">
                          {repo.name}
                          <ArrowUpRight size={13} className="ml-1 inline" />
                        </a>
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan transition hover:border-cyan"
                          >
                            <Globe size={10} />
                            Live
                          </a>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-mute">
                        {repo.description || REPO_SUMMARIES[repo.name] || 'Public repository'}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3 text-xs text-mute">
                      <div className="flex items-center gap-3">
                        {repo.language && <span className="font-mono text-[11px] text-ink/80">{repo.language}</span>}
                        <span className="inline-flex items-center gap-1"><Star size={12} /> {repo.stars}</span>
                        <span className="inline-flex items-center gap-1"><GitFork size={12} /> {repo.forks}</span>
                      </div>
                      {repo.pushed_at && (
                        <span className="font-mono text-[10px] text-mute/80">{formatDate(repo.pushed_at)}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
