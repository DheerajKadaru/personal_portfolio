import { motion } from 'framer-motion'
import Container from '../components/Container.jsx'
import { CONTACT } from '../data/contact.js'
import useCopyToClipboard from '../hooks/useCopyToClipboard.js'
import { FiMail } from 'react-icons/fi'
import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

const ease = [0.22, 1, 0.36, 1]

function Icon({ name }) {
  const className =
    'h-5 w-5 text-[var(--text-strong)] opacity-90 group-hover:opacity-100 transition'

  if (name === 'email') return <FiMail className={className} aria-hidden="true" />
  if (name === 'github') return <FaGithub className={className} aria-hidden="true" />
  if (name === 'linkedin') return <FaLinkedinIn className={className} aria-hidden="true" />
  if (name === 'instagram') return <FaInstagram className={className} aria-hidden="true" />
  if (name === 'leetcode') return <SiLeetcode className={className} aria-hidden="true" />
  
  return <FiMail className={className} aria-hidden="true" />
}

function ActionCard({ title, subtitle, icon, onClick, href, rightSlot }) {
  const base =
    'group relative block w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-left shadow-[var(--shadow-soft)] ring-1 ring-inset ring-[rgba(148,163,184,0.10)] transition duration-300 hover:ring-[var(--ring)]'

  const content = (
    <>
      <div className="pointer-events-none absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(70%_60%_at_50%_35%,black,transparent)]">
        <div className="hero-visual absolute inset-0" />
      </div>
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--chip)] text-[var(--text-strong)] ring-1 ring-inset ring-[var(--border)]">
            <Icon name={icon} />
          </span>
          <div>
            <div className="text-base font-semibold tracking-tight text-[var(--text-strong)]">
              {title}
            </div>
            <div className="mt-1 text-sm text-[var(--muted)]">{subtitle}</div>
          </div>
        </div>
        {rightSlot ? (
          <div className="mt-1 text-xs text-[var(--muted)]">{rightSlot}</div>
        ) : (
          <div className="mt-1 text-xs text-[var(--muted)] transition group-hover:text-[var(--text-strong)]">
            Open →
          </div>
        )}
      </div>
    </>
  )

  if (href) {
    return (
      <a
        className={base}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${title} (opens in a new tab)`}
      >
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={base} onClick={onClick}>
      {content}
    </button>
  )
}

export default function Contact() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[var(--border)]"
    >
      <Container className="py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
          transition={{ duration: 0.55, ease }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-3xl">
            Contact
          </h2>
          <p className="mt-3 text-[16px] leading-7 text-[var(--muted)]">
            Want to collaborate or discuss an internship opportunity? The fastest
            way to reach me is email.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="sm:col-span-3"
            >
              <ActionCard
                title="Email"
                subtitle={CONTACT.email}
                icon="email"
                href={`mailto:${CONTACT.email}`}
              />
            </motion.div>

            {CONTACT.links.map((l, i) => (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease, delay: 0.04 * i }}
              >
                <ActionCard
                  title={l.label}
                  subtitle="Profile"
                  icon={l.id}
                  href={l.href}
                />
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-xs text-[var(--muted)]"></p>
        </motion.div>
      </Container>
    </section>
  )
}

