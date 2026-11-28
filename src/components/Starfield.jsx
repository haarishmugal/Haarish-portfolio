import { useEffect, useRef } from 'react'

const STAR_COLORS = ['#eef2ff', '#d6e2ff', '#9ad7e4', '#b89eff', '#7c9bff']

export default function Starfield() {
  const canvasRef = useRef(null)
  const lightRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const light = lightRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d')
    if (!context) return undefined

    let stars = []
    let shootingStar = null
    let nextMeteorAt = performance.now() + 3200
    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const layout = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      width = Math.floor(window.innerWidth * dpr)
      height = Math.floor(window.innerHeight * dpr)
      canvas.width = width
      canvas.height = height

      const count = Math.round(Math.min(260, (window.innerWidth * window.innerHeight) / 7600))
      stars = Array.from({ length: Math.max(count, 65) }, () => {
        const z = Math.random()
        const colorIndex = z > 0.88 ? Math.floor(Math.random() * STAR_COLORS.length) : z > 0.65 ? 1 : 0
        return {
          x: Math.random(),
          y: Math.random(),
          z,
          r: (Math.random() * 1.15 + 0.3) * dpr,
          vx: (Math.random() - 0.5) * 0.000012 * (0.4 + z),
          vy: -(0.000008 + Math.random() * 0.00002) * (0.35 + z),
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0012 + Math.random() * 0.0024,
          color: STAR_COLORS[colorIndex],
        }
      })
    }

    const onMove = (event) => {
      pointer.tx = event.clientX / window.innerWidth - 0.5
      pointer.ty = event.clientY / window.innerHeight - 0.5
      light?.style.setProperty('--mx', `${event.clientX}px`)
      light?.style.setProperty('--my', `${event.clientY}px`)
    }

    const spawnMeteor = () => ({
      x: (0.15 + Math.random() * 0.7) * width,
      y: (0.05 + Math.random() * 0.35) * height,
      vx: (4.5 + Math.random() * 3.5) * dpr,
      vy: (2.2 + Math.random() * 2) * dpr,
      life: 0,
      maxLife: 34 + Math.random() * 16,
    })

    const draw = (now) => {
      if (!document.hidden) {
        if (!reduce) {
          pointer.x += (pointer.tx - pointer.x) * 0.045
          pointer.y += (pointer.ty - pointer.y) * 0.045
        }

        context.clearRect(0, 0, width, height)

        for (const star of stars) {
          if (!reduce) {
            star.x = (star.x + star.vx + 1) % 1
            star.y = (star.y + star.vy + 1) % 1
          }

          const shift = reduce ? 0 : 1
          const px = ((star.x + pointer.x * 0.032 * star.z * shift + 1) % 1) * width
          const py = ((star.y + pointer.y * 0.032 * star.z * shift + 1) % 1) * height
          const twinkle = reduce ? 0.75 : 0.55 + 0.45 * Math.sin(now * star.twinkleSpeed + star.phase)

          context.globalAlpha = (0.14 + star.z * 0.68) * twinkle
          context.fillStyle = star.color
          context.beginPath()
          context.arc(px, py, star.r, 0, Math.PI * 2)
          context.fill()

          // Subtle cross-flare on brightest foreground stars
          if (star.z > 0.94 && twinkle > 0.84) {
            context.globalAlpha = 0.22 * twinkle
            context.strokeStyle = star.color
            context.lineWidth = 0.75 * dpr
            const arm = star.r * 3.2
            context.beginPath()
            context.moveTo(px - arm, py)
            context.lineTo(px + arm, py)
            context.moveTo(px, py - arm)
            context.lineTo(px, py + arm)
            context.stroke()
          }
        }

        if (!reduce) {
          if (!shootingStar && now >= nextMeteorAt) {
            shootingStar = spawnMeteor()
          }

          if (shootingStar) {
            shootingStar.x += shootingStar.vx
            shootingStar.y += shootingStar.vy
            shootingStar.life += 1

            const progress = shootingStar.life / shootingStar.maxLife
            const alpha = Math.sin(progress * Math.PI) * 0.75
            const tailX = shootingStar.x - shootingStar.vx * 8
            const tailY = shootingStar.y - shootingStar.vy * 8

            const gradient = context.createLinearGradient(tailX, tailY, shootingStar.x, shootingStar.y)
            gradient.addColorStop(0, 'rgba(124, 155, 255, 0)')
            gradient.addColorStop(0.65, `rgba(139, 92, 246, ${alpha * 0.6})`)
            gradient.addColorStop(1, `rgba(238, 241, 250, ${alpha})`)

            context.globalAlpha = 1
            context.strokeStyle = gradient
            context.lineWidth = 1.3 * dpr
            context.beginPath()
            context.moveTo(tailX, tailY)
            context.lineTo(shootingStar.x, shootingStar.y)
            context.stroke()

            if (shootingStar.life >= shootingStar.maxLife) {
              shootingStar = null
              nextMeteorAt = now + 5200 + Math.random() * 6500
            }
          }
        }
      }

      frame = requestAnimationFrame(draw)
    }

    layout()
    frame = requestAnimationFrame(draw)
    window.addEventListener('resize', layout)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', layout)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />
      <div className="cosmic-grid" aria-hidden="true" />
      <div ref={lightRef} className="atmosphere" aria-hidden="true" />
    </>
  )
}
