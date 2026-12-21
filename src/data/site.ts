import type { NavItem, SiteConfig } from '../types'

/**
 * Personal details and links. Everything the site shows about you lives here.
 * Empty strings hide the related link or button, so nothing on the page is a dead end.
 */
export const site: SiteConfig = {
  name: 'Akanksha',
  title: 'Full Stack Developer',
  experienceYears: '2.5',
  location: 'India',
  headline: 'Building Digital Experiences, One Line of Code at a Time.',
  intro:
    "I'm a Full Stack Developer with 2.5 years of experience building scalable web applications, interactive user experiences, and enterprise solutions using modern web technologies.",
  availableForWork: false,
  resumePath: '/resume.pdf',
  // Messages from the contact form are forwarded to socials.email by FormSubmit (formsubmit.co).
  // Set VITE_CONTACT_ENDPOINT to use a different service such as Formspree.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || 'https://formsubmit.co/ajax/akanshabhardwaj2004@gmail.com',
  siteUrl: '',
  socials: {
    github: 'https://github.com/Akanshabhardwaj0999',
    linkedin: 'https://www.linkedin.com/in/akanshabhardwaj1805/',
    email: 'akanshabhardwaj2004@gmail.com',
  },
  heroKeywords: ['React', 'TypeScript', 'Liferay DXP', 'Redux Toolkit', 'Spring Boot', 'Supabase', 'Tailwind CSS'],
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'What I Do' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Highlights' },
  { id: 'contact', label: 'Contact' },
]
