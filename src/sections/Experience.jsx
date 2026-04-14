import { motion } from 'framer-motion'
import Container from '../components/Container.jsx'
import { EXPERIENCE } from '../data/experience.js'

const ease = [0.22, 1, 0.36, 1]

const toneClasses = {
  primary:
    'bg-[rgba(59,130,246,0.12)] text-[var(--text-strong)] ring-[rgba(59,130,246,0.22)]',
  secondary:
    'bg-[rgba(139,92,246,0.12)] text-[var(--text-strong)] ring-[rgba(139,92,246,0.22)]',
  muted:
    'bg-[var(--chip)] text-[var(--text)] ring-[var(--border)]',
}

export default function Experience() {
  return (
    <section
      id="experience"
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
                Experience
              </h2>
              <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[var(--muted)]">
                Internship experiences that strengthened my ML workflow,
                software engineering habits, and systems thinking.
              </p>
            </div>
            <div className="hidden h-px flex-1 bg-[var(--border)] sm:block" />
          </div>

          <div className="relative">
            <div className="absolute left-[11px] top-2 bottom-2 w-px bg-[linear-gradient(to_bottom,rgba(59,130,246,0.45),rgba(148,163,184,0.12))] sm:left-1/2 sm:-translate-x-px" />

            <div className="space-y-8">
              {EXPERIENCE.map((item, index) => {
                const isRight = index % 2 === 1

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-12% 0px -8% 0px' }}
                    transition={{ duration: 0.55, delay: index * 0.06, ease }}
                    className="relative sm:grid sm:grid-cols-2 sm:gap-12"
                  >
                    <div
                      className={[
                        'pl-10 sm:pl-0',
                        isRight ? 'sm:col-start-2' : '',
                      ].join(' ')}
                    >
                      <div className="absolute left-0 top-6 flex h-6 w-6 items-center justify-center sm:left-1/2 sm:-translate-x-1/2">
                        <span className="h-3.5 w-3.5 rounded-full border border-[rgba(255,255,255,0.12)] bg-[var(--accent)] shadow-[0_0_0_6px_rgba(59,130,246,0.10)]" />
                      </div>

                      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)]">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h3 className="text-xl font-semibold tracking-tight text-[var(--text-strong)]">
                              {item.role}
                            </h3>
                            <p className="mt-1 text-sm text-[var(--muted)]">
                              {item.organization}
                            </p>
                          </div>

                          <span
                            className={[
                              'rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset',
                              toneClasses[item.tone],
                            ].join(' ')}
                          >
                            {item.duration}
                          </span>
                        </div>

                        <p className="mt-5 text-[15px] leading-7 text-[var(--muted)]">
                          {item.description}
                        </p>

                        <div className="mt-5 space-y-3">
                          {item.points.map((point) => (
                            <div key={point} className="flex items-start gap-3">
                              <span className="mt-2 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                              <p className="text-sm leading-7 text-[var(--text)]">
                                {point}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

