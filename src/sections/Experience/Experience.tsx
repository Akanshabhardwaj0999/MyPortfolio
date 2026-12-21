import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, Briefcase, CalendarDays, CheckCircle2 } from 'lucide-react'
import { useRef } from 'react'
import { Badge, Section, SectionHeading } from '../../components/ui/primitives'
import { experience } from '../../data/experience'
import type { ExperienceItem } from '../../types'
import { cn, formatDuration, formatMonth } from '../../utils'

function TimelineCard({ item, index }: { item: ExperienceItem; index: number }) {
  const current = item.end === null
  const left = index % 2 === 0
  return (
    <li className="relative grid md:grid-cols-2 md:gap-14">
      {/* node */}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="absolute left-4 top-8 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full bg-bg ring-2 ring-accent md:left-1/2"
      >
        {current && <span className="absolute inset-0 animate-ping rounded-full bg-accent/30" />}
        <Briefcase size={15} className="text-accent" />
      </motion.span>

      <motion.article
        initial={{ opacity: 0, y: 48, rotate: left ? -1.5 : 1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn('gradient-border glass ml-12 rounded-3xl p-6 transition-shadow duration-500 hover:shadow-soft sm:p-8 md:ml-0', left ? 'md:col-start-1' : 'md:col-start-2')}
      >
        <div className="flex flex-wrap items-center gap-2">
          {current ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-500 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-current" /> Current
            </span>
          ) : null}
          <Badge>{item.type}</Badge>
        </div>

        <h3 className="mt-4 text-xl font-bold sm:text-2xl">{item.role}</h3>
        <p className="mt-1 font-medium text-gradient">{item.company}</p>
        <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
          <CalendarDays size={14} />
          {formatMonth(item.start)} – {item.end ? formatMonth(item.end) : 'Present'}
          <span className="text-subtle">·</span>
          {formatDuration(item.start, item.end)}
        </p>

        <p className="mt-5 leading-relaxed text-muted">{item.summary}</p>

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {item.projects.map((p) =>
            p.url ? (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name}: ${p.description}. Visit the live site, opens in a new tab`}
                className="group/proj rounded-2xl border border-line bg-bg/50 px-4 py-3 transition-colors duration-300 hover:border-accent/50 hover:bg-accent-soft"
              >
                <p className="flex items-center justify-between gap-2 font-display text-sm font-bold">
                  {p.name}
                  <ArrowUpRight size={15} className="shrink-0 text-muted transition-all duration-300 group-hover/proj:-translate-y-0.5 group-hover/proj:translate-x-0.5 group-hover/proj:text-accent" />
                </p>
                <p className="text-xs text-muted">{p.description}</p>
                <p className="mt-1.5 truncate font-mono text-[11px] text-accent">{p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</p>
              </a>
            ) : (
              <div key={p.name} className="rounded-2xl border border-line bg-bg/50 px-4 py-3">
                <p className="font-display text-sm font-bold">{p.name}</p>
                <p className="text-xs text-muted">{p.description}</p>
              </div>
            ),
          )}
        </div>

        <ul className="mt-6 space-y-2.5">
          {item.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-fg/85">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-2" />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {item.tech.map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>
      </motion.article>
    </li>
  )
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Professional experience"
        title="Where I've been"
        highlight="shipping."
        description="Enterprise insurance platforms at InfoAxon, and an e-commerce internship before that."
      />

      <ol ref={ref} className="relative space-y-12">
        {/* rail */}
        <span aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2" />
        <motion.span aria-hidden style={{ scaleY }} className="absolute bottom-0 left-4 top-0 w-[2px] origin-top -translate-x-[0.5px] bg-accent md:left-1/2" />
        {experience.map((item, i) => (
          <TimelineCard key={item.id} item={item} index={i} />
        ))}
      </ol>
    </Section>
  )
}
