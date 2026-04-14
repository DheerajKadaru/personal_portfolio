import { motion } from 'framer-motion'
import Container from '../components/Container.jsx'
import { ACHIEVEMENTS } from '../data/achievements.js'

const ease = [0.22, 1, 0.36, 1]

const toneRing = {
  primary: 'hover:ring-[rgba(96,165,250,0.35)]',
  secondary: 'hover:ring-[rgba(167,139,250,0.35)]',
  muted: 'hover:ring-[rgba(148,163,184,0.22)]',
}

function Icon({ name }) {
  const common =
    'h-5 w-5 text-[var(--text-strong)] opacity-90 group-hover:opacity-100 transition'

  if (name === 'code') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
        <path
          d="M9 18L3 12L9 6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 6L21 12L15 18"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (name === 'trophy') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
        <path
          d="M8 4H16V7C16 9.761 13.761 12 11 12H13C15.761 12 18 9.761 18 7V4H20V7C20 10.866 16.866 14 13 14H11C7.134 14 4 10.866 4 7V4H6V7C6 9.761 8.239 12 11 12H13"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 14V17"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M9 20H15"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
      <path
        d="M16 11C17.657 11 19 9.657 19 8C19 6.343 17.657 5 16 5C14.343 5 13 6.343 13 8C13 9.657 14.343 11 16 11Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8 11C9.657 11 11 9.657 11 8C11 6.343 9.657 5 8 5C6.343 5 5 6.343 5 8C5 9.657 6.343 11 8 11Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.5 19C4.3 16.6 6.3 15 8.6 15H9.4C10.6 15 11.7 15.4 12.5 16.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20.5 19C19.7 16.6 17.7 15 15.4 15H14.6C13.4 15 12.3 15.4 11.5 16.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-24 border-t border-[var(--border)]"
    >
      <Container className="py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
          transition={{ duration: 0.55, ease }}
        >
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-3xl">
                Achievements
              </h2>
              <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[var(--muted)]">
                Milestones that reflect consistency, ownership, and execution.
              </p>
            </div>
            <div className="hidden h-px flex-1 bg-[var(--border)] sm:block" />
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid gap-6 md:grid-cols-3"
          >
            {ACHIEVEMENTS.map((a) => {
              const Component = a.href ? motion.a : motion.article
              return (
                <Component
                  key={a.id}
                  href={a.href}
                  target={a.href ? '_blank' : undefined}
                  rel={a.href ? 'noopener noreferrer' : undefined}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.55, ease }}
                  whileHover={{ y: -4 }}
                  className={[
                    'group relative overflow-hidden rounded-3xl border p-6',
                    'border-[var(--border)] bg-[var(--surface)]',
                    'shadow-[var(--shadow-soft)] ring-1 ring-inset ring-[rgba(148,163,184,0.10)]',
                    'transition duration-300 block',
                    a.href ? 'cursor-pointer' : '',
                    toneRing[a.tone] ?? toneRing.muted,
                  ].join(' ')}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(70%_60%_at_50%_35%,black,transparent)]">
                    <div className="hero-visual absolute inset-0" />
                  </div>

                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--chip)] ring-1 ring-inset ring-[var(--border)]">
                          <Icon name={a.icon} />
                        </span>
                        <h3 className="text-lg font-semibold tracking-tight text-[var(--text-strong)]">
                          {a.title}
                        </h3>
                      </div>
                      
                      {a.href && (
                        <div className="text-[var(--muted)] opacity-0 transition group-hover:opacity-100">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-4 w-4"
                          >
                            <path
                              fillRule="evenodd"
                              d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                      {a.description}
                    </p>
                  </div>
                </Component>
              )
            })}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

