import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GithubIcon } from '../../components/ui/BrandIcons'
import { Badge, Section, SectionHeading, TiltCard } from '../../components/ui/primitives'
import { projectCategories, projects } from '../../data/projects'
import type { Project } from '../../types'
import { cn } from '../../utils'
import { ProjectVisual } from './Mockups'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard max={4} glow={project.theme.glow} className="rounded-[2rem]">
        <article className="group relative grid overflow-hidden rounded-[2rem] border border-line bg-card/70 backdrop-blur-sm transition-colors duration-500 hover:border-line-strong lg:grid-cols-[1.15fr_1fr]">
          {/* visual */}
          <Link
            to={`/projects/${project.slug}`}
            aria-label={`Open ${project.name} case study`}
            className={cn('relative block aspect-[16/11] overflow-hidden lg:aspect-auto lg:min-h-[420px]', reversed && 'lg:order-2')}
          >
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
              <ProjectVisual project={project} />
            </div>
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: `linear-gradient(180deg, transparent 40%, ${project.theme.glow})` }}
            />
          </Link>

          {/* copy */}
          <div className="relative flex flex-col p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-subtle">0{index + 1}</span>
              <span className="h-px w-6 bg-line-strong" />
              <span className="text-xs font-medium uppercase tracking-widest text-muted">{project.type}</span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span className="text-fg">
                {project.name}
              </span>
            </h3>
            <p className="mt-2 font-display text-lg font-semibold text-fg/90">{project.tagline}</p>
            <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>

            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.tech.slice(0, 6).map((t) => (
                <li key={t}>
                  <Badge>{t}</Badge>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
              <Link
                to={`/projects/${project.slug}`}
                className="group/btn inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                View case study
                <ArrowUpRight size={16} className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </Link>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors hover:border-line-strong"
              >
                <GithubIcon size={16} /> Code
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors hover:border-line-strong"
                >
                  <ExternalLink size={15} /> Live demo
                </a>
              )}
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.li>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>('All')
  const visible = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter])

  return (
    <Section id="projects" className="bg-bg-2/40">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Featured projects"
          title="Things I've built"
          highlight="for fun."
          description="Personal projects where I explore real-time systems end to end, from database design to the final interaction."
        />
        <LayoutGroup>
          <div role="group" aria-label="Filter projects by category" className="glass mb-14 inline-flex w-fit flex-wrap gap-1 rounded-full p-1">
            {projectCategories.map((c) => {
              const active = c === filter
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={active}
                  className={cn('relative rounded-full px-4 py-2 text-sm font-medium transition-colors', active ? 'text-on-accent' : 'text-muted hover:text-fg')}
                >
                  {active && (
                    <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                  <span className="relative">{c}</span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>
      </div>

      <motion.ul layout className="space-y-8">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} />
          ))}
        </AnimatePresence>
      </motion.ul>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} project{visible.length === 1 ? '' : 's'}
      </p>
    </Section>
  )
}
