import { useEffect, useState } from 'react'

const IDS = ['about', 'skills', 'projects', 'github-activity', 'journey', 'certifications', 'contact']

export default function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const elements = IDS.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      {
        rootMargin: '-42% 0px -48% 0px',
        threshold: [0, 0.2, 0.45, 0.7],
      },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return active
}
