import { motion } from 'motion/react'
import { Section, SectionHeading, TiltCard } from '../../components/ui/primitives'
import { fadeUp, stagger } from '../../utils/motion'
import { skillCategories } from '../../data/skills'
import { cn } from '../../utils'

export function Skills() {
  return (
    <Section id="skills" className="bg-bg-2/40">
      <SectionHeading
        eyebrow="Technical skills"
        title="The toolkit behind"
        highlight="the work."
        description="From pixel-perfect React interfaces to Spring Boot services and enterprise Liferay portals: the technologies I use every day."
      />

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger(0.07)}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {skillCategories.map(({ id, title, description, icon: Icon, skills }, i) => (
          <motion.li key={id} variants={fadeUp} className={cn([0, 5, 6, 7].includes(i) && 'lg:col-span-2')}>
            <TiltCard max={5} className="h-full rounded-3xl">
              <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card/70 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40">
                <div className="mb-5 flex items-start justify-between">
                  <motion.span
                    whileHover={{ rotate: -12, scale: 1.12 }}
                    className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent ring-1 ring-accent/20 transition-shadow group-hover:shadow-[0_8px_20px_-10px_rgb(0_0_0/0.25)]"
                  >
                    <Icon size={22} />
                  </motion.span>
                  <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm text-muted">{description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <li key={s}>
                      <motion.span
                        whileHover={{ y: -2 }}
                        className="inline-block rounded-lg border border-line bg-bg/60 px-2.5 py-1 text-xs font-medium text-fg/85 transition-colors hover:border-accent-2/50 hover:text-accent-2"
                      >
                        {s}
                      </motion.span>
                    </li>
                  ))}
                </ul>
              </article>
            </TiltCard>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
