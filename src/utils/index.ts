/** Join class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' })

export function formatMonth(iso: string) {
  return monthFmt.format(new Date(iso))
}

/** Human duration between two ISO dates (end = today when null), e.g. "2 yrs 1 mo". */
export function formatDuration(start: string, end: string | null, now = new Date()) {
  const s = new Date(start)
  const e = end ? new Date(end) : now
  let months = (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth())
  let days = e.getDate() - s.getDate()
  if (days < 0) {
    months -= 1
    days += 30
  }
  if (days >= 15) months += 1 // round to the nearest month
  months = Math.max(1, months)
  const y = Math.floor(months / 12)
  const m = months % 12
  const parts = []
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`)
  if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`)
  return parts.join(' ')
}

/** Smooth-scroll to a section id; falls back to instant when reduced motion is on. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  return true
}
