import { motion } from 'motion/react'
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Lightbulb, Target, Wrench } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ButtonAnchor } from '../components/ui/Button'
import { GithubIcon } from '../components/ui/BrandIcons'
import { Badge, Reveal } from '../components/ui/primitives'
import { fadeUp, stagger } from '../utils/motion'
import { getProject, projects } from '../data/projects'
import { site } from '../data/site'
import { useDocumentMeta } from '../hooks'
import { ProjectVisual } from '../sections/Projects/Mockups'
import NotFoundPage from './NotFoundPage'

function Block({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="py-14 sm:py-20">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent-2">{eyebrow}</p>
        <h2 className="mb-10 text-3xl font-bold sm:text-4xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  useDocumentMeta(project ? `${project.name}: ${project.tagline} · ${site.name}` : `Project not found · ${site.name}`, project?.summary)

  if (!project) return <NotFoundPage />

  const idx = projects.indexOf(project)
  const next = projects[(idx + 1) % projects.length]

  return (
    <article className="pb-10 pt-28 sm:pt-36">
      <div className="container-page">
        <Link to="/#projects" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          All projects
        </Link>

        {/* header */}
        <motion.header initial="hidden" animate="show" variants={stagger(0.08, 0.1)} className="mt-8 max-w-3xl">
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            <Badge>{project.type}</Badge>
            {project.categories.map((c) => (
              <Badge key={c}>{c}</Badge>
            ))}
            <Badge>{project.year}</Badge>
          </motion.div>
          <motion.h1 variants={fadeUp} className="mt-6 font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
            <span className="text-fg">
              {project.name}
            </span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 font-display text-xl font-semibold sm:text-2xl">
            {project.tagline}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-muted">
            {project.description}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <ButtonAnchor href={project.github} target="_blank" rel="noopener noreferrer" size="lg">
              <GithubIcon size={17} /> View source on GitHub
            </ButtonAnchor>
            {project.liveUrl && (
              <ButtonAnchor href={project.liveUrl} target="_blank" rel="noopener noreferrer" size="lg" variant="secondary">
                <ExternalLink size={16} /> Live demo
              </ButtonAnchor>
            )}
          </motion.div>
        </motion.header>

        {/* hero visual */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14"
        >
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] opacity-60 blur-3xl" style={{ background: `radial-gradient(60% 60% at 50% 50%, ${project.theme.glow}, transparent)` }} />
          <div className="overflow-hidden rounded-[2rem] border border-line shadow-soft">
            <div className="flex items-center gap-1.5 border-b border-line bg-card px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate font-mono text-xs text-subtle">{project.slug}.app</span>
            </div>
            <div className="aspect-[4/3] sm:aspect-[16/9]">
              <ProjectVisual project={project} />
            </div>
          </div>
          {project.screenshots.length === 0 && <p className="mt-3 text-center text-xs text-subtle">Illustrated interface mockup based on the real app's design.</p>}
        </motion.div>

        {/* problem / solution */}
        <div className="grid gap-5 pt-20 md:grid-cols-2">
          {[
            { icon: Target, label: 'The problem', text: project.problem },
            { icon: Lightbulb, label: 'The solution', text: project.solution },
          ].map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={i * 0.1}>
              <div className="gradient-border glass h-full rounded-3xl p-7 sm:p-8">
                <Icon className="text-accent" />
                <h2 className="mt-4 text-2xl font-bold">{label}</h2>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Block eyebrow="Features" title="What it does">
          <motion.ul initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger(0.06)} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.features.map((f) => (
              <motion.li key={f.title} variants={fadeUp} className="group rounded-3xl border border-line bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
                <CheckCircle2 size={18} className="text-accent-2" />
                <h3 className="mt-4 font-display font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.detail}</p>
              </motion.li>
            ))}
          </motion.ul>
        </Block>

        <Block eyebrow="Architecture" title="How it's built">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <ol className="relative space-y-5 border-l border-line pl-8">
              {project.architecture.map((a, i) => (
                <Reveal as="li" key={a} delay={i * 0.05} className="relative">
                  <span className="absolute -left-[45px] grid h-7 w-7 place-items-center rounded-full bg-bg font-mono text-xs text-accent ring-1 ring-accent/50">{i + 1}</span>
                  <p className="leading-relaxed text-fg/85">{a}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.1}>
              <div className="glass rounded-3xl p-7">
                <p className="mb-4 font-display font-semibold">Tech stack</p>
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t}>
                      <Badge className="px-3.5 py-1.5 text-sm">{t}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Block>

        <Block eyebrow="Challenges" title="Problems worth solving">
          <div className="grid gap-5 md:grid-cols-2">
            {project.challenges.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.1}>
                <div className="h-full rounded-3xl border border-line bg-card/60 p-7 transition-colors hover:border-accent/40">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                      <Wrench size={18} />
                    </span>
                    <h3 className="font-display text-lg font-bold">{c.title}</h3>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed">
                    <span className="font-semibold text-fg">Challenge: </span>
                    <span className="text-muted">{c.problem}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">
                    <span className="font-semibold text-accent-2">Approach: </span>
                    <span className="text-muted">{c.solution}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          {project.limitations && (
            <Reveal className="mt-5">
              <div className="flex gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 text-sm">
                <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-500" />
                <div>
                  <p className="font-semibold">Known limitation</p>
                  {project.limitations.map((l) => (
                    <p key={l} className="mt-1 text-muted">
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </Block>

        {/* next project */}
        {next.slug !== project.slug && (
          <Reveal>
            <Link to={`/projects/${next.slug}`} className="group mt-6 flex items-center justify-between gap-6 rounded-[2rem] border border-line bg-card/60 p-7 transition-colors hover:border-accent/40 sm:p-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-subtle">Next project</p>
                <p className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
                  <span className="text-fg">
                    {next.name}
                  </span>
                </p>
                <p className="mt-2 text-muted">{next.tagline}</p>
              </div>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-fg text-bg transition-transform duration-500 group-hover:-rotate-45">
                <ArrowRight />
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </article>
  )
}
