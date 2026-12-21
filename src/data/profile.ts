import { Blocks, Briefcase, Code2, GraduationCap, Plug, Rocket, Server, Sparkles } from 'lucide-react'
import type { Achievement, EducationItem, Service } from '../types'

export const aboutParagraphs = [
  'I am a Full Stack Developer with 2.5 years of experience developing, maintaining and optimising web applications. At InfoAxon I build enterprise insurance journeys with React, TypeScript, JavaScript, Bootstrap, Liferay DXP and React Client Extensions.',
  'I enjoy building scalable applications and reusable components, integrating APIs, untangling complex bugs, optimising code and crafting interactive user experiences.',
  'Outside work I love learning modern technologies, exploring AI-powered development and building real-time side projects such as NEXA and Clash5.',
]

export const aboutFacts = [
  { label: 'Current role', value: 'Solution Developer' },
  { label: 'Company', value: 'InfoAxon Technologies' },
  { label: 'Focus', value: 'React · TypeScript · Liferay' },
  { label: 'Degree', value: 'B.Tech CSE, 2025' },
]

export const education: EducationItem[] = [
  {
    institution: 'The Technological Institute of Textile & Sciences',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    start: '2021',
    end: '2025',
    location: 'Bhiwani, Haryana',
    notes: ['Began a professional React internship during the final year of the degree.'],
  },
]

/** Factual milestones only. Add awards or certifications here as you earn them. */
export const achievements: Achievement[] = [
  { value: '2', label: 'Enterprise insurance platforms', detail: 'Contributor to MIBL and INLIC journeys on Liferay DXP.', icon: Briefcase },
  { value: '2', label: 'Real-time apps shipped solo', detail: 'NEXA and Clash5, both built on Supabase Realtime.', icon: Rocket },
  { value: '2.5', label: 'Years building for the web', detail: 'From React intern to Solution Developer.', icon: Code2 },
  { value: '2025', label: 'B.Tech graduate', detail: 'Computer Science and Engineering.', icon: GraduationCap },
]

export const services: Service[] = [
  {
    title: 'Frontend Engineering',
    description: 'Responsive, accessible React + TypeScript interfaces with reusable component systems.',
    icon: Code2,
    points: ['Component libraries', 'Dynamic forms & validation', 'Performance tuning'],
  },
  {
    title: 'Enterprise Portals',
    description: 'Liferay DXP solutions and React Client Extensions for large, regulated businesses.',
    icon: Blocks,
    points: ['Client Extensions', 'Insurance journeys', 'Shared modules'],
  },
  {
    title: 'API Integration',
    description: 'Connecting front ends to REST services with clean, predictable state management.',
    icon: Plug,
    points: ['REST APIs', 'Redux Toolkit', 'Error handling'],
  },
  {
    title: 'Backend Services',
    description: 'Java and Spring Boot services backed by MySQL or SQL Server.',
    icon: Server,
    points: ['Spring Boot', 'Relational data', 'Supabase'],
  },
  {
    title: 'Real-time Experiences',
    description: 'Multi-user apps where state stays in sync across devices.',
    icon: Sparkles,
    points: ['Realtime channels', 'Presence', 'Conflict-safe updates'],
  },
]
