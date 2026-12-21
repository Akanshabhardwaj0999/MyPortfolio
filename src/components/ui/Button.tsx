import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const base =
  'relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none transition-colors duration-300 disabled:opacity-60 disabled:pointer-events-none overflow-hidden group'

const variants: Record<Variant, string> = {
  primary:
    'text-on-accent bg-accent shadow-[0_10px_24px_-14px_rgb(0_0_0/0.45)] hover:bg-accent-hi hover:shadow-[0_14px_30px_-14px_rgb(0_0_0/0.5)]',
  secondary: 'glass text-fg hover:border-line-strong hover:bg-card-hover',
  ghost: 'text-muted hover:text-fg hover:bg-accent-soft',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

const motionProps = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.96 },
  transition: { type: 'spring', stiffness: 400, damping: 22 },
} as const

function Shine({ variant }: { variant: Variant }) {
  if (variant !== 'primary') return null
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  )
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'md', className, children, ...rest }: CommonProps & HTMLMotionProps<'button'>) {
  return (
    <motion.button {...motionProps} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Shine variant={variant} />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </motion.button>
  )
}

export function ButtonAnchor({ variant = 'primary', size = 'md', className, children, ...rest }: CommonProps & HTMLMotionProps<'a'>) {
  return (
    <motion.a {...motionProps} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Shine variant={variant} />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </motion.a>
  )
}

const MotionLink = motion.create(Link)

export function ButtonLink({ variant = 'primary', size = 'md', className, children, to }: CommonProps & { to: string }) {
  return (
    <MotionLink to={to} {...motionProps} className={cn(base, variants[variant], sizes[size], className)}>
      <Shine variant={variant} />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </MotionLink>
  )
}
