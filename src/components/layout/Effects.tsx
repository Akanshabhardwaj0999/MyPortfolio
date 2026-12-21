import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useScrolled } from '../../hooks'
import { useTheme } from '../../hooks/useTheme'

/** Thin gradient bar showing page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent" />
}

/** Fixed animated gradient blobs, grid and particles behind everything. */
export function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="absolute -left-[10%] -top-[10%] h-[45vmax] w-[45vmax] rounded-full bg-accent/[0.06] blur-[120px] [animation:blob_22s_ease-in-out_infinite] dark:bg-accent/[0.06]" />
      <div className="absolute -right-[15%] top-[20%] h-[40vmax] w-[40vmax] rounded-full bg-accent-2/[0.05] blur-[120px] [animation:blob_26s_ease-in-out_infinite_reverse] dark:bg-accent-2/[0.04]" />
      <div className="absolute bottom-[-20%] left-[25%] h-[35vmax] w-[35vmax] rounded-full bg-accent/[0.04] blur-[120px] [animation:blob_30s_ease-in-out_infinite]" />
      <Particles />
    </div>
  )
}

/** Lightweight canvas particles; paused when the tab is hidden, skipped for reduced motion. */
function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || reduce) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    const count = window.innerWidth < 640 ? 28 : 60
    const color = theme === 'dark' ? '255,255,255' : '60,60,60'
    const pts = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: -Math.random() * 0.00018 - 0.00004,
      a: Math.random() * 0.5 + 0.15,
    }))

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -0.02) p.y = 1.02
        if (p.x < -0.02) p.x = 1.02
        if (p.x > 1.02) p.x = -0.02
        ctx.beginPath()
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color},${p.a})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(tick)
    }

    resize()
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduce, theme])

  return <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-70" />
}

export function BackToTop() {
  const show = useScrolled(700)
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-accent text-on-accent shadow-[0_10px_24px_-10px_rgb(0_0_0/0.25)] sm:bottom-8 sm:right-8"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/** Minimal preloader shown once per visit. */
export function Preloader() {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(() => {
    try {
      return sessionStorage.getItem('preloaded') === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (done) return
    const t = setTimeout(() => {
      setDone(true)
      try {
        sessionStorage.setItem('preloaded', '1')
      } catch {
        /* ignore */
      }
    }, reduce ? 200 : 1400)
    return () => clearTimeout(t)
  }, [done, reduce])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[200] grid place-items-center bg-bg"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 14 }}
              className="grid h-16 w-16 place-items-center rounded-2xl bg-accent font-display text-3xl font-extrabold text-on-accent shadow-[0_20px_40px_-16px_rgb(0_0_0/0.25)]"
            >
              A
            </motion.div>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-line">
              <motion.div initial={{ x: '-100%' }} animate={{ x: '0%' }} transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }} className="h-full w-full bg-accent" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

