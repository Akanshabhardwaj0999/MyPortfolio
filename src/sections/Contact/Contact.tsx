import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, Send } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '../../components/ui/Button'
import { Reveal, Section, SectionHeading } from '../../components/ui/primitives'
import { getSocialLinks, ResumeButton } from '../../components/ui/SocialLinks'
import { site } from '../../data/site'
import { cn } from '../../utils'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(80, 'Name is too long.'),
  email: site.contactEndpoint ? z.email('Please enter a valid email address.') : z.string().optional(),
  subject: z.string().trim().min(3, 'Subject should be at least 3 characters.').max(120, 'Subject is too long.'),
  message: z.string().trim().min(20, 'Message should be at least 20 characters.').max(2000, 'Message is too long (2000 characters max).'),
  // Honeypot: real visitors never see or fill this field.
  company: z.string().max(0).optional(),
})

type FormValues = z.infer<typeof schema>
type Status = { kind: 'idle' } | { kind: 'success'; message: string; gmailUrl?: string } | { kind: 'error'; message: string }

const canPost = Boolean(site.contactEndpoint)
const canMail = Boolean(site.socials.email)

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg/90">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-error`} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-500 dark:text-rose-400">
            <AlertCircle size={12} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (invalid: boolean) =>
  cn(
    'w-full rounded-2xl border bg-bg/60 px-4 py-3 text-sm text-fg placeholder:text-subtle outline-none transition-all duration-300',
    'focus:border-accent focus:bg-bg focus:ring-4 focus:ring-accent/15',
    invalid ? 'border-rose-500/70' : 'border-line hover:border-line-strong',
  )

function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onTouched' })

  const onSubmit = async (values: FormValues) => {
    if (values.company) return // bot
    setStatus({ kind: 'idle' })

    if (canPost) {
      try {
        const res = await fetch(site.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name,
            email: values.email, // form services use this as the reply-to address
            subject: values.subject,
            message: values.message,
            _subject: `Portfolio message: ${values.subject}`,
            _template: 'table',
          }),
        })
        const data = (await res.json().catch(() => ({}))) as { success?: string | boolean }
        // FormSubmit can answer 200 with success: "false", so check the body too.
        if (!res.ok || String(data.success) === 'false') throw new Error(`Request failed (${res.status})`)
        reset()
        setStatus({ kind: 'success', message: 'Thanks! Your message is on its way. I will get back to you soon.' })
      } catch {
        setStatus({
          kind: 'error',
          message: canMail ? `Sorry, the message could not be sent. Please email me directly at ${site.socials.email}.` : 'Sorry, the message could not be sent. Please try again in a moment.',
        })
      }
      return
    }

    // No endpoint configured: open the visitor's own email app, so the mail is sent from their address.
    const to = site.socials.email
    const subject = encodeURIComponent(values.subject)
    const body = encodeURIComponent(`${values.message}\n\nRegards,\n${values.name}`)
    window.location.assign(`mailto:${to}?subject=${subject}&body=${body}`)
    setStatus({
      kind: 'success',
      message: 'Your email app should open with the message ready. Just press Send there.',
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${subject}&body=${body}`,
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="gradient-border glass space-y-5 rounded-[2rem] p-6 sm:p-8">
      <div className={cn('grid gap-5', canPost && 'sm:grid-cols-2')}>
        <Field id="name" label="Your name" error={errors.name?.message}>
          <input id="name" autoComplete="name" placeholder="Jane Doe" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={inputCls(!!errors.name)} {...register('name')} />
        </Field>
        {/* With the email-app flow the visitor's own address is the sender, so no email field is needed. */}
        {canPost && (
          <Field id="email" label="Email address" error={errors.email?.message}>
            <input id="email" type="email" autoComplete="email" placeholder="jane@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={inputCls(!!errors.email)} {...register('email')} />
          </Field>
        )}
      </div>
      <Field id="subject" label="Subject" error={errors.subject?.message}>
        <input id="subject" placeholder="Opportunity at …" aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'subject-error' : undefined} className={inputCls(!!errors.subject)} {...register('subject')} />
      </Field>
      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea id="message" rows={5} placeholder="Tell me about the role or project…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={cn(inputCls(!!errors.message), 'resize-y')} {...register('message')} />
      </Field>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register('company')} />

      <div className="flex flex-col items-start gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting} className="shrink-0">
          {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
          {isSubmitting ? 'Sending…' : canPost ? 'Send message' : 'Send via email'}
        </Button>
        <AnimatePresence mode="wait">
          {status.kind !== 'idle' && (
            <motion.p
              key={status.kind}
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn('flex items-start gap-2 text-sm', status.kind === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400')}
            >
              {status.kind === 'success' ? <CheckCircle2 size={16} className="mt-0.5 shrink-0" /> : <AlertCircle size={16} className="mt-0.5 shrink-0" />}
              <span>
                {status.message}
                {status.kind === 'success' && status.gmailUrl && (
                  <>
                    {' '}
                    No email app?{' '}
                    <a href={status.gmailUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2 hover:text-fg">
                      Open in Gmail
                    </a>
                  </>
                )}
              </span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }
  return (
    <button type="button" onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-fg">
      {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
    </button>
  )
}

export function Contact() {
  const links = getSocialLinks()
  const formAvailable = canPost || canMail

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact me"
            title="Let's build something"
            highlight="great together."
            description="Hiring for a frontend or full stack role, or have a project in mind? My inbox is open, and I usually reply within a couple of days."
          />
          <Reveal className="space-y-3">
            {links.map(({ label, href, icon: Icon, external }) => (
              <div key={label} className="glass group flex items-center gap-4 rounded-2xl p-3 pr-4 transition-colors hover:border-accent/40">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent transition-transform group-hover:scale-110">
                  <Icon size={18} />
                </span>
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="min-w-0 flex-1">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="block truncate text-sm font-medium">{href.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '')}</span>
                </a>
                {label === 'Email' && <CopyEmail email={site.socials.email} />}
              </div>
            ))}
            <div className="pt-3">
              <ResumeButton size="md" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          {formAvailable ? (
            <ContactForm />
          ) : (
            <div className="gradient-border glass flex h-full flex-col items-start justify-center gap-4 rounded-[2rem] p-8">
              <Mail className="text-accent" />
              <p className="font-display text-xl font-bold">The best way to reach me</p>
              <p className="text-muted">Connect with me through the links on this page. I'd love to hear from you.</p>
              {import.meta.env.DEV && (
                <p className="rounded-xl border border-dashed border-amber-500/50 p-3 font-mono text-xs text-amber-600 dark:text-amber-400">
                  Dev note: set <code>socials.email</code> in src/data/site.ts or <code>VITE_CONTACT_ENDPOINT</code> to enable the contact form.
                </p>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
