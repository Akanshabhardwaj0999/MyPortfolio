import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { fadeUp, introDelay, stagger } from '../../utils/motion'
import { ResumeButton, SocialLinks } from '../../components/ui/SocialLinks'
import { experience } from '../../data/experience'
import { projects } from '../../data/projects'
import { site } from '../../data/site'
import { scrollToSection } from '../../utils'

function RotatingKeyword({ words }: { words: string[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200)
    return () => clearInterval(t)
  }, [words.length])
  return (
    <span className="relative inline-grid h-[1.4em] min-w-[9ch] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient font-semibold"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const word = {
  hidden: { opacity: 0, y: '0.6em', filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
}

function Headline() {
  const words = site.headline.split(' ')
  return (
    <motion.h1 variants={stagger(0.06, 0.2)} className="font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.4rem]">
      {words.map((w, i) => {
        const highlight = /Digital|Experiences/.test(w)
        return (
          <motion.span key={i} variants={word} className={`mr-[0.25em] inline-block ${highlight ? 'text-gradient' : ''}`}>
            {w}
          </motion.span>
        )
      })}
    </motion.h1>
  )
}

const codeLines = [
  { t: 'const', c: 'text-accent-2' },
  { t: ' developer', c: 'text-fg' },
  { t: ' = {', c: 'text-muted' },
]

function ProfileVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      {/* orbit rings */}
      <div className="absolute inset-[6%] rounded-full border border-line [animation:spin-slow_40s_linear_infinite]">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent-2 shadow-[0_0_12px_2px_rgb(0_0_0/0.25)]" />
      </div>
      <div className="absolute inset-[18%] rounded-full border border-dashed border-line-strong [animation:spin-slow_60s_linear_infinite_reverse]">
        <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_2px_rgb(0_0_0/0.25)]" />
      </div>

      {/* portrait / monogram */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-[27%] rounded-full bg-accent p-[3px] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]"
      >
        <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-full bg-bg-2">
          <div className="absolute inset-0 bg-accent-soft" />
          <span className="relative font-display text-7xl font-extrabold text-gradient sm:text-8xl">A</span>
        </div>
      </motion.div>

      {/* floating code card */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{ opacity: { delay: 0.8 }, x: { delay: 0.8, duration: 0.8 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
        className="glass absolute bottom-[6%] left-0 w-[58%] rounded-2xl p-3.5 font-mono text-[10.5px] leading-relaxed shadow-soft sm:text-xs"
      >
        <div className="mb-2 flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <p>
          {codeLines.map((l, i) => (
            <span key={i} className={l.c}>
              {l.t}
            </span>
          ))}
        </p>
        <p className="pl-3">
          <span className="text-accent-2">role</span>
          <span className="text-muted">: </span>
          <span className="text-accent">'{site.title}'</span>,
        </p>
        <p className="pl-3">
          <span className="text-accent-2">years</span>
          <span className="text-muted">: </span>
          <span className="text-accent-2">{site.experienceYears}</span>,
        </p>
        <p className="pl-3">
          <span className="text-accent-2">loves</span>
          <span className="text-muted">: [</span>
          <span className="text-accent">'React'</span>, <span className="text-accent">'TS'</span>
          <span className="text-muted">]</span>
        </p>
        <p className="text-muted">{'}'}</p>
      </motion.div>

      {/* floating chips */}
      {[
        { label: 'React', cls: 'right-[2%] top-[14%]', d: 0 },
        { label: 'Liferay DXP', cls: 'left-[2%] top-[22%]', d: 1.2 },
        { label: 'TypeScript', cls: 'right-[0%] bottom-[24%]', d: 2.1 },
      ].map((chip) => (
        <motion.span
          key={chip.label}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
          transition={{ opacity: { delay: 1 + chip.d * 0.2 }, scale: { delay: 1 + chip.d * 0.2 }, y: { duration: 5, delay: chip.d, repeat: Infinity, ease: 'easeInOut' } }}
          className={`glass absolute rounded-full px-3.5 py-1.5 text-xs font-medium shadow-soft ${chip.cls}`}
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
          {chip.label}
        </motion.span>
      ))}
    </div>
  )
}

export function Hero() {
  const [delay] = useState(introDelay)
  const stats = [
    { value: `${site.experienceYears}+`, label: 'Years experience' },
    { value: String(experience[0].projects.length), label: 'Enterprise clients' },
    { value: String(projects.length), label: 'Real-time side projects' },
  ]

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center pb-16 pt-28 sm:pt-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <motion.div initial="hidden" animate="show" variants={stagger(0.1, delay)}>
          {site.availableForWork && (
            <motion.p variants={fadeUp} className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to new opportunities
            </motion.p>
          )}

          <motion.p variants={fadeUp} className="mb-5 inline-flex items-center gap-2 font-mono text-sm text-muted">
            <Sparkles size={15} className="text-accent-2" />
            Hi, I'm <span className="font-semibold text-fg">{site.name}</span> · {site.title}
          </motion.p>

          <Headline />

          <motion.p variants={fadeUp} className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {site.intro}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 text-base text-muted sm:text-lg" aria-live="polite">
            Currently crafting with <RotatingKeyword words={site.heroKeywords} />
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => scrollToSection('projects')}>
              Explore My Work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Button>
            <ResumeButton />
            <SocialLinks className="sm:ml-2" />
          </motion.div>

          <motion.dl variants={fadeUp} className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold sm:text-4xl">
                  <span className="text-gradient">{s.value}</span>
                </dd>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <div className="hidden sm:block">
          <ProfileVisual />
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.6 }, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-subtle hover:text-fg md:flex"
      >
        Scroll
        <ArrowDown size={14} />
      </motion.button>
    </section>
  )
}
