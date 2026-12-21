import { motion } from 'motion/react'
import { CalendarDays, GraduationCap, MapPin } from 'lucide-react'
import { Section, SectionHeading, TiltCard } from '../../components/ui/primitives'
import { fadeUp, stagger } from '../../utils/motion'
import { achievements, education, services } from '../../data/profile'

export function Services() {
  return (
    <Section id="services">
      <SectionHeading eyebrow="What I do" title="How I can" highlight="help your team." align="center" />
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger(0.08)}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6"
      >
        {services.map(({ title, description, icon: Icon, points }, i) => (
          <motion.li key={title} variants={fadeUp} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-soft">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent/0 blur-2xl transition-all duration-700 group-hover:bg-accent/10" />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon size={22} />
              </span>
              <h3 className="relative mt-5 text-xl font-bold">{title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">{description}</p>
              <ul className="relative mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-fg/75">
                {points.map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-accent-2" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" className="bg-bg-2/40">
      <SectionHeading eyebrow="Education" title="Where the" highlight="foundation was laid." />
      {education.map((e) => (
        <motion.div key={e.institution} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <TiltCard max={3} className="rounded-[2rem]">
            <article className="gradient-border glass relative grid gap-8 overflow-hidden rounded-[2rem] p-7 sm:p-10 md:grid-cols-[auto_1fr] md:items-center">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/[0.06] blur-3xl" />
              <div className="relative grid h-24 w-24 place-items-center rounded-3xl bg-accent text-on-accent shadow-[0_20px_40px_-20px_rgb(0_0_0/0.25)] sm:h-28 sm:w-28">
                <GraduationCap size={44} />
              </div>
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-2">{e.degree}</p>
                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{e.field}</h3>
                <p className="mt-2 text-lg text-fg/85">{e.institution}</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} /> {e.start} – {e.end}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} /> {e.location}
                  </span>
                </div>
                {e.notes.map((n) => (
                  <p key={n} className="mt-4 text-sm text-muted">
                    {n}
                  </p>
                ))}
              </div>
            </article>
          </TiltCard>
        </motion.div>
      ))}
    </Section>
  )
}

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading eyebrow="Highlights" title="Milestones" highlight="so far." description="A few numbers that sum up the journey from intern to Solution Developer." />
      <motion.ul initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} variants={stagger(0.1)} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map(({ value, label, detail, icon: Icon }) => (
          <motion.li key={label} variants={fadeUp}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card/60 p-6 transition-colors duration-500 hover:border-accent/40">
              <Icon size={20} className="text-accent-2 transition-transform duration-500 group-hover:scale-125" />
              <p className="mt-6 font-display text-5xl font-extrabold">
                <span className="text-gradient">{value}</span>
              </p>
              <h3 className="mt-2 font-display font-semibold">{label}</h3>
              <p className="mt-1.5 text-sm text-muted">{detail}</p>
              <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
            </article>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
