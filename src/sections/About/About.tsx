import { motion } from 'motion/react'
import { Code2, MapPin } from 'lucide-react'
import { Reveal, Section, SectionHeading } from '../../components/ui/primitives'
import { fadeUp, stagger } from '../../utils/motion'
import { aboutFacts, aboutParagraphs } from '../../data/profile'
import { site } from '../../data/site'

const marquee = ['React.js', 'TypeScript', 'Liferay DXP', 'Redux Toolkit', 'Java', 'Spring Boot', 'Tailwind CSS', 'Supabase', 'REST APIs', 'MySQL', 'Git', 'Jenkins']

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About me" title="Engineer by craft," highlight="builder at heart." />

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={stagger(0.12)} className="space-y-5">
          {aboutParagraphs.map((p, i) => (
            <motion.p key={i} variants={fadeUp} className={i === 0 ? 'text-lg leading-relaxed text-fg/90 sm:text-xl' : 'leading-relaxed text-muted sm:text-lg'}>
              {p}
            </motion.p>
          ))}
        </motion.div>

        <Reveal delay={0.15}>
          <div className="gradient-border glass rounded-3xl p-6 sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <Code2 size={20} />
              </span>
              <div>
                <p className="font-display font-semibold">{site.name}</p>
                <p className="inline-flex items-center gap-1 text-xs text-muted">
                  <MapPin size={12} /> {site.location}
                </p>
              </div>
            </div>
            <dl className="divide-y divide-line">
              {aboutFacts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="text-right font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      {/* tech marquee */}
      <div className="relative mt-20 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden>
        <div className="flex w-max gap-3 [animation:marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="glass whitespace-nowrap rounded-full px-5 py-2 font-display text-sm font-semibold text-muted">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
