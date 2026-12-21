import { useEffect, useState } from 'react'

/** Tracks which section is currently in view (for nav highlighting). */
export function useActiveSection(ids: string[], enabled = true) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    if (!enabled) return
    const visible = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio)
          else visible.delete(entry.target.id)
        }
        // Pick the first visible section in document order.
        const first = ids.find((id) => visible.has(id))
        if (first) setActive(first)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    )
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, enabled])

  return active
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

let resumeCheck: Promise<boolean> | null = null

/**
 * True once the resume PDF actually exists in /public. Vite and Vercel fall back to
 * index.html for missing files, so the content type is checked rather than the status.
 */
export function useResumeAvailable(path: string) {
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    if (!path) return
    let alive = true
    resumeCheck ??= fetch(path, { method: 'HEAD' })
      .then((r) => r.ok && (r.headers.get('content-type') ?? '').includes('pdf'))
      .catch(() => false)
    resumeCheck.then((ok) => alive && setAvailable(ok))
    return () => {
      alive = false
    }
  }, [path])
  return available
}

/** Sets the document title and description for the current page. */
export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    if (description) document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
  }, [title, description])
}
