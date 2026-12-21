import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useRef, type ReactNode, type PointerEvent } from 'react'
import { cn } from '../../utils'
import { fadeUp, stagger } from '../../utils/motion'

/** Fades content up when it scrolls into view. */
export function Reveal({ children, className, delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'section' }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={{
        hidden: fadeUp.hidden,
        show: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </Comp>
  )
}

export function Section({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn('relative overflow-x-clip py-24 sm:py-32', className)}>
      <div className="container-page">{children}</div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, highlight, description, align = 'left' }: { eyebrow: string; title: string; highlight?: string; description?: string; align?: 'left' | 'center' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={stagger(0.1)}
      className={cn('mb-14 max-w-2xl', align === 'center' && 'mx-auto text-center')}
    >
      <motion.p variants={fadeUp} className={cn('mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-accent-2', align === 'center' && 'justify-center')}>
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-accent-2" />
        {eyebrow}
      </motion.p>
      <motion.h2 variants={fadeUp} className="text-3xl font-bold leading-tight sm:text-5xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </motion.h2>
      {description && (
        <motion.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border border-line bg-accent-soft/60 px-3 py-1 text-xs font-medium text-fg/85', className)}>
      {children}
    </span>
  )
}

/** Card that tilts slightly toward the pointer (fine pointers only, off for reduced motion). */
export function TiltCard({ children, className, max = 8, glow = 'color-mix(in srgb, var(--accent) 12%, transparent)' }: { children: ReactNode; className?: string; max?: number; glow?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const sx = useSpring(x, { stiffness: 200, damping: 20 })
  const sy = useSpring(y, { stiffness: 200, damping: 20 })
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const glowX = useTransform(sx, (v) => `${v * 100}%`)
  const glowY = useTransform(sy, (v) => `${v * 100}%`)
  const background = useTransform([glowX, glowY], ([gx, gy]) => `radial-gradient(420px circle at ${gx} ${gy}, ${glow}, transparent 45%)`)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width)
    y.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    x.set(0.5)
    y.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      className={cn('group/tilt relative', className)}
    >
      {!reduce && <motion.div aria-hidden style={{ background }} className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100" />}
      {children}
    </motion.div>
  )
}
