import { motion } from 'motion/react'
import { ArrowLeft, Compass } from 'lucide-react'
import { ButtonLink } from '../components/ui/Button'
import { site } from '../data/site'
import { useDocumentMeta } from '../hooks'

export default function NotFoundPage() {
  useDocumentMeta(`Page not found · ${site.name}`)
  return (
    <section className="grid min-h-[100svh] place-items-center px-5 pt-20">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 150, damping: 14 }}
          className="relative mx-auto font-display text-[9rem] font-extrabold leading-none tracking-tighter sm:text-[13rem]"
        >
          <span className="text-gradient">404</span>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            className="absolute -right-4 -top-2 text-accent-2 sm:-right-8"
            aria-hidden
          >
            <Compass size={44} />
          </motion.span>
        </motion.div>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">This page wandered off.</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">The link may be broken or the page may have moved. Let's get you back to familiar ground.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" size="lg">
            <ArrowLeft size={16} /> Back home
          </ButtonLink>
          <ButtonLink to="/#projects" size="lg" variant="secondary">
            See projects
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
