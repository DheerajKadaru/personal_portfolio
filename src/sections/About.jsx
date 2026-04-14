import { motion } from 'framer-motion'
import Container from '../components/Container.jsx'
import { ABOUT } from '../data/about.js'

const ease = [0.22, 1, 0.36, 1]

function Accent({ children }) {
  return <span className="text-[var(--text-strong)]">{children}</span>
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-[var(--border)]">
      <Container className="py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
          transition={{ duration: 0.55, ease }}
        >
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-3xl">
              {ABOUT.title}
            </h2>
            <div className="hidden h-px flex-1 bg-[var(--border)] sm:block" />
          </div>

          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="max-w-xl"
            >
              <div className="space-y-5 text-[16px] leading-7 text-[var(--muted)]">
                <p>
                  I’m a <Accent>B.Tech CSE</Accent> student with a strong academic
                  record (<Accent>CGPA 9.58</Accent>) and a practical builder
                  mindset — I like shipping <Accent>clean</Accent>,{' '}
                  <Accent>reliable</Accent> software.
                </p>
                <p>
                  My core strengths are <Accent>problem solving</Accent> (
                  <Accent>500+</Accent> DSA problems), <Accent>backend</Accent>{' '}
                  development (Flask, MySQL), and <Accent>ML projects</Accent>{' '}
                  where the goal is a usable feature — not just a model.
                </p>
                <p>
                  I’ve also had some exposure to cybersecurity during an
                  internship, mainly around fundamentals and secure thinking while
                  building systems.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {ABOUT.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-2xl bg-[var(--surface-subtle)] px-4 py-3 ring-1 ring-inset ring-[var(--border)]"
                  >
                    <div className="text-xs text-[var(--muted)]">{h.label}</div>
                    <div className="mt-1 text-sm font-medium text-[var(--text-strong)]">
                      {h.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="relative"
            >
              <div className="absolute -top-10 right-0 h-40 w-40 rounded-full bg-[rgba(59,130,246,0.10)] blur-3xl" />
              <div className="absolute -bottom-10 left-0 h-40 w-40 rounded-full bg-[rgba(139,92,246,0.10)] blur-3xl" />

              <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)]">
                <div className="absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(70%_60%_at_50%_35%,black,transparent)]">
                  <div className="hero-visual absolute inset-0" />
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-[var(--text-strong)]">
                      Snapshot
                    </div>
                    <div className="text-xs text-[var(--muted)]">
                      fundamentals → shipping
                    </div>
                  </div>

                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {ABOUT.snapshot.map((s) => {
                        const Component = s.link ? 'a' : 'div'
                        return (
                          <Component
                            key={s.k}
                            href={s.link}
                            target={s.link ? '_blank' : undefined}
                            rel={s.link ? 'noopener noreferrer' : undefined}
                            className={[
                              'rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 transition-transform',
                              s.link ? 'cursor-pointer hover:scale-[1.03] active:scale-[0.98]' : '',
                            ].join(' ')}
                          >
                            <div className="text-[11px] text-[var(--muted)]">
                              {s.k}
                            </div>
                            <div className="mt-1 text-lg font-semibold text-[var(--text-strong)] flex items-center justify-between gap-1">
                              <span>{s.v}</span>
                              {s.link && (
                                <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3 text-[var(--muted)] opacity-50">
                                  <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                                </svg>
                              )}
                            </div>
                          </Component>
                        )
                      })}
                    </div>

                  <div className="mt-5 rounded-2xl bg-[var(--surface-subtle)] p-5 ring-1 ring-inset ring-[var(--border)]">
                    <div className="text-sm font-semibold text-[var(--text-strong)]">
                      What I optimize for
                    </div>
                    <div className="mt-3 grid gap-3">
                      {[
                        {
                          t: 'Readable UI',
                          d: 'Clear hierarchy, spacing, and typography.',
                        },
                        {
                          t: 'Solid backend basics',
                          d: 'APIs, DB design, and debugging discipline.',
                        },
                        {
                          t: 'Practical ML',
                          d: 'Features that behave well in real usage.',
                        },
                      ].map((row) => (
                        <div
                          key={row.t}
                          className="flex items-start gap-3 rounded-xl bg-[var(--surface-subtle)] p-3 ring-1 ring-inset ring-[var(--border)]"
                        >
                          <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                          <div>
                            <div className="text-sm font-medium text-[var(--text-strong)]">
                              {row.t}
                            </div>
                            <div className="mt-0.5 text-sm text-[var(--muted)]">
                              {row.d}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 text-xs text-[var(--muted)]">
                    Currently open to internships and project collaborations.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

