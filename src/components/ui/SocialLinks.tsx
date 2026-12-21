import { motion } from 'motion/react'
import { Download, Mail } from 'lucide-react'
import type { ComponentType } from 'react'
import { site } from '../../data/site'
import { useResumeAvailable } from '../../hooks'
import { cn } from '../../utils'
import { ButtonAnchor } from './Button'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

interface LinkDef {
  label: string
  href: string
  icon: ComponentType<{ size?: number }>
  external: boolean
}

/** Only links with a configured URL are returned, so nothing renders as a dead button. */
// eslint-disable-next-line react-refresh/only-export-components
export function getSocialLinks(): LinkDef[] {
  const { github, linkedin, email } = site.socials
  const links: LinkDef[] = []
  if (github) links.push({ label: 'GitHub', href: github, icon: GithubIcon, external: true })
  if (linkedin) links.push({ label: 'LinkedIn', href: linkedin, icon: LinkedinIcon, external: true })
  if (email) links.push({ label: 'Email', href: `mailto:${email}`, icon: Mail, external: false })
  return links
}

export function SocialLinks({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' }) {
  const links = getSocialLinks()
  const box = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {links.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <motion.a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            whileHover={{ y: -3, rotate: -6 }}
            whileTap={{ scale: 0.9 }}
            className={cn('glass grid place-items-center rounded-full text-muted transition-colors hover:border-accent/60 hover:text-fg', box)}
          >
            <Icon size={size === 'sm' ? 16 : 18} />
          </motion.a>
        </li>
      ))}
    </ul>
  )
}

export function ResumeButton({ variant = 'secondary', size = 'lg', className }: { variant?: 'primary' | 'secondary'; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const available = useResumeAvailable(site.resumePath)
  if (!available) return null
  return (
    <ButtonAnchor href={site.resumePath} download={`${site.name}-Resume.pdf`} variant={variant} size={size} className={className}>
      <Download size={16} className="transition-transform group-hover:translate-y-0.5" />
      Download Resume
    </ButtonAnchor>
  )
}
