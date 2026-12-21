import { Blocks, Bot, Code2, Database, GitBranch, Layers, Server, Users } from 'lucide-react'
import type { SkillCategory } from '../types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Interfaces that are fast, accessible and pleasant to use.',
    icon: Code2,
    skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'state',
    title: 'State Management',
    description: 'Predictable data flow for complex journeys.',
    icon: Layers,
    skills: ['Redux', 'Redux Toolkit'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Services and APIs behind the UI.',
    icon: Server,
    skills: ['Java', 'Spring Boot', 'REST APIs', 'API Integration'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modelling and queries.',
    icon: Database,
    skills: ['MySQL', 'Microsoft SQL Server'],
  },
  {
    id: 'cms',
    title: 'CMS & Enterprise',
    description: 'Enterprise portals and extensions.',
    icon: Blocks,
    skills: ['Liferay DXP', 'React Client Extensions'],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    description: 'Shipping, versioning and automation.',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'GitLab', 'Jenkins', 'Linux'],
  },
  {
    id: 'ai',
    title: 'AI-Powered Development',
    description: 'Using AI tools to build faster and better.',
    icon: Bot,
    skills: ['Claude', 'Cursor', 'AI-assisted coding'],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    description: 'How I work with people and problems.',
    icon: Users,
    skills: ['Team Leadership', 'Communication', 'Problem Solving', 'Debugging', 'Testing', 'Code Optimisation', 'Team Collaboration'],
  },
]
