import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Container from '../components/Container.jsx'
import { PROJECTS } from '../data/projects.js'

const ease = [0.22, 1, 0.36, 1]

function ProjectCard({ project, onOpen, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px -10% 0px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={[
        'group relative overflow-hidden rounded-3xl border p-6',
        'border-[var(--border)] bg-[var(--surface)]',
        'shadow-[var(--shadow-soft)] transition-shadow duration-300',
        project.featured
          ? 'lg:-translate-y-2'
          : '',
      ].join(' ')}
    >
      <div
        className={[
          'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100',
          project.accent,
        ].join(' ')}
      />
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-transparent transition duration-300 group-hover:ring-[var(--ring)]" />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
              {project.eyebrow}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-strong)]">
              {project.title}
            </h3>
          </div>
          {project.featured ? (
            <span className="rounded-full bg-[rgba(59,130,246,0.12)] px-3 py-1 text-[11px] font-medium text-[var(--text-strong)] ring-1 ring-inset ring-[rgba(59,130,246,0.28)]">
              Highlighted
            </span>
          ) : null}
        </div>

        <p className="mt-5 text-[15px] leading-7 text-[var(--muted)]">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-[var(--chip)] px-3 py-1 text-xs text-[var(--text)] ring-1 ring-inset ring-[var(--border)]"
            >
              {item}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-[var(--surface-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-strong)] ring-1 ring-inset ring-[var(--border)] transition hover:bg-[var(--chip-hover)]"
        >
          View Details
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </motion.article>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(2,6,23,0.72)] px-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.38, ease }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-strong)] p-6 shadow-[var(--shadow-soft)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${project.id}-title`}
          >
            <div
              className={[
                'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-100',
                project.accent,
              ].join(' ')}
            />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                    {project.eyebrow}
                  </p>
                  <h3
                    id={`${project.id}-title`}
                    className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-strong)]"
                  >
                    {project.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-[rgba(255,255,255,0.05)] px-3 py-2 text-sm text-[var(--text-strong)] ring-1 ring-inset ring-[rgba(148,163,184,0.14)] transition hover:bg-[rgba(255,255,255,0.08)]"
                  aria-label="Close project details"
                >
                  Close
                </button>
              </div>

              <p className="mt-6 text-base leading-7 text-[var(--text)]">
                {project.details}
              </p>

              <div className="mt-6 rounded-2xl bg-[var(--surface-subtle)] p-5 ring-1 ring-inset ring-[var(--border)]">
                <div className="text-sm font-medium text-[var(--text-strong)]">
                  Why it matters
                </div>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  {project.impact}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[var(--chip)] px-3 py-1 text-xs text-[var(--text)] ring-1 ring-inset ring-[var(--border)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <>
      <section
        id="projects"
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
                  Projects
                </h2>
                <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[var(--muted)]">
                  A small set of projects that reflect how I approach machine
                  learning, product thinking, and implementation quality.
                </p>
              </div>
              <div className="hidden h-px flex-1 bg-[var(--border)] sm:block" />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {PROJECTS.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={setSelectedProject}
                />
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  )
}

