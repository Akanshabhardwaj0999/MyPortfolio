import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { navItems, site } from '../../data/site'
import { useActiveSection, useScrolled } from '../../hooks'
import { useTheme } from '../../hooks/useTheme'
import { cn, scrollToSection } from '../../utils'
import { SocialLinks } from '../ui/SocialLinks'

const sectionIds = navItems.map((n) => n.id)

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      whileTap={{ scale: 0.85, rotate: 30 }}
      className="glass grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:text-fg"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -14, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 14, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.25 }}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

export function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onHome = pathname === '/'
  const active = useActiveSection(sectionIds, onHome)
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  // Lock page scroll while the mobile menu is open (links close it in go()).
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (e: MouseEvent, id: string) => {
    e.preventDefault()
    setOpen(false)
    if (onHome) {
      scrollToSection(id)
      history.replaceState(null, '', id === 'home' ? '/' : `/#${id}`)
    } else {
      navigate(id === 'home' ? '/' : `/#${id}`)
    }
  }

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-500', scrolled ? 'py-2.5' : 'py-4 sm:py-5')}>
      <div className="container-page">
        <nav
          aria-label="Primary"
          className={cn(
            'flex items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-4',
            scrolled ? 'border border-line bg-bg/85 shadow-soft backdrop-blur-xl' : 'border border-transparent',
          )}
        >
          <Link to="/" onClick={(e) => go(e, 'home')} className="group flex items-center gap-2.5 pl-1" aria-label={`${site.name}, back to top`}>
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-accent font-display text-base font-extrabold text-on-accent shadow-[0_8px_20px_-10px_rgb(0_0_0/0.25)] transition-transform duration-500 group-hover:rotate-[360deg]">
              A
            </span>
            <span className="hidden font-display text-[15px] font-bold sm:block">
              {site.name}
              <span className="text-accent-2">.</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.slice(1).map((item) => {
              const isActive = onHome && active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn('relative block rounded-full px-3 py-2 text-[13px] font-medium transition-colors', isActive ? 'text-fg' : 'text-muted hover:text-fg')}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-accent-soft ring-1 ring-accent/30"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <SocialLinks size="sm" className="hidden md:flex" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="glass grid h-10 w-10 place-items-center rounded-full text-fg lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 -z-10 bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
              className="container-page flex h-full flex-col justify-center gap-1 pt-16"
            >
              {navItems.map((item, i) => (
                <motion.li key={item.id} variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    className={cn(
                      'flex items-baseline gap-4 py-2.5 font-display text-3xl font-bold transition-colors',
                      onHome && active === item.id ? 'text-gradient' : 'text-fg/80 hover:text-fg',
                    )}
                  >
                    <span className="font-mono text-xs font-normal text-subtle">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="mt-8">
                <SocialLinks />
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
