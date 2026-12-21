import { AnimatePresence, motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation, useOutlet } from 'react-router-dom'
import { navItems, site } from '../../data/site'
import { scrollToSection } from '../../utils'
import { ResumeButton, SocialLinks } from '../ui/SocialLinks'
import { BackgroundFX, BackToTop, Preloader, ScrollProgress } from './Effects'
import { Navbar } from './Navbar'

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="container-page flex flex-col gap-10 py-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-md">
            <p className="font-display text-2xl font-bold">
              {site.name}
              <span className="text-accent-2">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {site.title} crafting enterprise journeys and real-time experiences with React and TypeScript.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SocialLinks />
              <ResumeButton size="md" />
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
              {navItems.map((n) => (
                <li key={n.id}>
                  <Link to={n.id === 'home' ? '/' : `/#${n.id}`} className="text-muted transition-colors hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Designed & built with <Heart size={12} className="fill-accent text-accent" /> using React, TypeScript & Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}

/** Restores scroll on navigation: jumps to #hash targets, otherwise to the top. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Wait for the page transition to mount the section.
      const t = setTimeout(() => scrollToSection(id), 450)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Preloader />
      <ScrollProgress />
      <BackgroundFX />
      <ScrollManager />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {outlet}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <BackToTop />
    </>
  )
}
