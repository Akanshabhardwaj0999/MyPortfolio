import type { Variants } from 'motion/react'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

/** Seconds the hero entrance should wait so it plays after the preloader on a first visit. */
export function introDelay() {
  try {
    return sessionStorage.getItem('preloaded') === '1' ? 0.15 : 1.5
  } catch {
    return 1.5
  }
}
