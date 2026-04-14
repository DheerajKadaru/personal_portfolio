import { motion } from 'framer-motion'
import Container from '../components/Container.jsx'
import { SKILL_GROUPS } from '../data/skills.js'

const ease = [0.22, 1, 0.36, 1]

function SkillPill({ children }) {
  return (
    <motion.span
      whileHover={{ y: -2, scale: 1.02 }}
      transition={{ duration: 0.25, ease }}
      className={[
        'inline-flex items-center rounded-full px-3 py-1 text-xs',
        'bg-[var(--chip)] text-[var(--text)]',
        'ring-1 ring-inset ring-[var(--border)]',
        'hover:ring-[var(--ring)]',
      ].join(' ')}
    >
      {children}
    </motion.span>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-[var(--border)]">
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
                Skills
              </h2>
              <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[var(--muted)]">
                A focused stack around problem solving, backend fundamentals, and
                ML tooling—picked for shipping real projects.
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
            className="grid gap-6 lg:grid-cols-2"
          >
            {SKILL_GROUPS.map((group) => (
              <motion.div
                key={group.title}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.55, ease }}
                className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(70%_60%_at_50%_35%,black,transparent)]">
                  <div className="hero-visual absolute inset-0" />
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold tracking-tight text-[var(--text-strong)]">
                      {group.title}
                    </h3>
                    <span className="text-xs text-[var(--muted)]">
                      {group.items.length} skills
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((s) => (
                      <SkillPill key={s}>{s}</SkillPill>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

