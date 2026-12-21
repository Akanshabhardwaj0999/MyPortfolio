import type { LucideIcon } from 'lucide-react'

export interface SocialLinks {
  /** Leave empty to hide the link everywhere. */
  github: string
  linkedin: string
  email: string
}

export interface SiteConfig {
  name: string
  title: string
  experienceYears: string
  location: string
  headline: string
  intro: string
  /** Shows the green "open to opportunities" badge in the hero. */
  availableForWork: boolean
  /** Path under /public. The download buttons appear only once this file exists. */
  resumePath: string
  /** Optional Formspree / Web3Forms-style endpoint that accepts a JSON POST. */
  contactEndpoint: string
  siteUrl: string
  socials: SocialLinks
  heroKeywords: string[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  type: 'Full-time' | 'Internship'
  start: string // ISO yyyy-mm-dd
  end: string | null // null = present
  location?: string
  summary: string
  /** url is optional: when set, the project tile links to the live site. */
  projects: { name: string; description: string; url?: string }[]
  highlights: string[]
  tech: string[]
}

export type ProjectCategory = 'Real-time' | 'Music' | 'Gaming'

export interface ProjectSection {
  title: string
  body: string
}

export interface ProjectChallenge {
  title: string
  problem: string
  solution: string
}

export interface Project {
  slug: string
  name: string
  tagline: string
  type: string
  year: string
  categories: ProjectCategory[]
  summary: string
  description: string
  problem: string
  solution: string
  features: { title: string; detail: string }[]
  architecture: string[]
  challenges: ProjectChallenge[]
  limitations?: string[]
  tech: string[]
  github: string
  /** Leave empty until the project is deployed. */
  liveUrl: string
  /** Optional real screenshots in /public; the illustrated mockup is used when empty. */
  screenshots: { src: string; alt: string }[]
  theme: {
    from: string
    to: string
    glow: string
  }
}

export interface SkillCategory {
  id: string
  title: string
  description: string
  icon: LucideIcon
  skills: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  field: string
  start: string
  end: string
  location: string
  notes: string[]
}

export interface Achievement {
  value: string
  label: string
  detail: string
  icon: LucideIcon
}

export interface Service {
  title: string
  description: string
  icon: LucideIcon
  points: string[]
}

export interface NavItem {
  id: string
  label: string
}
