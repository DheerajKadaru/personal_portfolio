import { motion } from 'framer-motion'
import Container from './Container.jsx'

export default function SectionShell({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-[var(--border)]">
      <Container className="py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-3xl">
              {title}
            </h2>
            <div className="hidden h-px flex-1 bg-[var(--border)] sm:block" />
          </div>

          {children ?? (
            <p className="max-w-2xl text-[16px] leading-7 text-[var(--muted)]">
              Section content coming next.
            </p>
          )}
        </motion.div>
      </Container>
    </section>
  )
}

