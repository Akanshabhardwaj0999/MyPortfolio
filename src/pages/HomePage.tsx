import { useDocumentMeta } from '../hooks'
import { site } from '../data/site'
import { About } from '../sections/About/About'
import { Contact } from '../sections/Contact/Contact'
import { Experience } from '../sections/Experience/Experience'
import { Hero } from '../sections/Hero/Hero'
import { Achievements, Education, Services } from '../sections/Highlights/Highlights'
import { Projects } from '../sections/Projects/Projects'
import { Skills } from '../sections/Skills/Skills'

export default function HomePage() {
  useDocumentMeta(`${site.name} · ${site.title}`, `${site.name} is a ${site.title} with ${site.experienceYears} years of experience in React, TypeScript and Liferay DXP, building enterprise insurance platforms and real-time web apps.`)
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <Education />
      <Achievements />
      <Contact />
    </>
  )
}
