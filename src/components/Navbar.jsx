import { motion, useScroll } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import Container from './Container.jsx'
import { NAV_LINKS } from '../data/nav.js'
import useActiveSection from '../hooks/useActiveSection.js'
import useTheme from '../hooks/useTheme.js'
import { FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi'

function useScrolled(threshold = 8) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const unsub = scrollY.on('change', (y) => setScrolled(y > threshold))
    return () => unsub()
  }, [scrollY, threshold])

  return scrolled
}

export default function Navbar() {
  const scrolled = useScrolled(10)
  const activeId = useActiveSection()
  const { theme, toggle } = useTheme()
  const [activeOverride, setActiveOverride] = useState(null)
  const [isOpen, setIsOpen] = useState(false)

  const items = useMemo(
    () => [
      { id: 'top', label: 'Home' },
      ...NAV_LINKS,
    ],
    [],
  )

  const handleNavClick = (e, id) => {
    // If it's a mobile link, we close the menu first
    setIsOpen(false)

    // Manual scroll for better reliability
    const targetId = id === 'top' ? 'top' : id
    const element = document.getElementById(targetId)
    
    if (element) {
      e.preventDefault()
      
      // We give a tiny delay to let the menu closure begin
      // This helps avoid race conditions with layout shifts
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' })
        // Also update hash manually for URL consistency
        window.history.pushState(null, '', id === 'top' ? '#' : `#${id}`)
      }, 10)
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className={[
          'border-b',
          'transition-colors duration-300',
          scrolled
            ? 'border-[var(--border-strong)] bg-[var(--surface)] backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        ].join(' ')}
        initial={false}
      >
        <Container className="py-4">
          <div className="flex items-center justify-between gap-6">
            <a
              href="#top"
              className="group inline-flex items-center gap-2 rounded-lg text-sm font-semibold tracking-tight text-[var(--text-strong)]"
              aria-label="Go to top"
            >
              <span className="relative">
                Dheeraj Kadaru<span className="text-[var(--muted)]"></span>
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </span>
            </a>

            <nav className="hidden items-center gap-1 md:flex">
              {items.map((item) => {
                const computedActive = activeId === item.id
                const isActive =
                  activeOverride != null
                    ? item.id === activeOverride
                    : computedActive

                return (
                  <a
                    key={item.id}
                    href={item.id === 'top' ? '#top' : `#${item.id}`}
                    className={[
                      'group relative rounded-lg px-3 py-2 text-sm',
                      'transition-colors duration-200',
                      isActive
                        ? 'text-[var(--text-strong)]'
                        : 'text-[var(--muted)] hover:text-[var(--text-strong)]',
                    ].join(' ')}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                    <span
                      className={[
                        'absolute inset-x-3 -bottom-[2px] h-px',
                        'bg-[var(--accent)]',
                        'transition-all duration-300',
                        isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-70',
                      ].join(' ')}
                    />
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggle}
                className={[
                  'inline-flex items-center justify-center rounded-lg px-3 py-2',
                  'bg-[var(--surface-subtle)] text-[var(--text-strong)]',
                  'ring-1 ring-inset ring-[var(--border)] transition',
                  'hover:bg-[var(--surface-subtle-hover)]',
                ].join(' ')}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? (
                  <FiSun className="h-[18px] w-[18px]" />
                ) : (
                  <FiMoon className="h-[18px] w-[18px]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center rounded-lg bg-[var(--surface-subtle)] p-2 text-[var(--text-strong)] ring-1 ring-inset ring-[var(--border)] transition hover:bg-[var(--surface-subtle-hover)] md:hidden"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
              >
                {isOpen ? (
                  <FiX className="h-5 w-5" />
                ) : (
                  <FiMenu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Menu */}
        <motion.div
          initial="closed"
          animate={isOpen ? 'open' : 'closed'}
          variants={{
            open: { height: 'auto', opacity: 1, display: 'block' },
            closed: { height: 0, opacity: 0, transitionEnd: { display: 'none' } },
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="border-t border-[var(--border)] bg-[var(--surface-strong)] backdrop-blur-3xl md:hidden"
        >
          <nav className="flex flex-col gap-1 p-4">
            {items.map((item) => (
              <a
                key={item.id}
                href={item.id === 'top' ? '#top' : `#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="rounded-xl px-4 py-4 text-base font-semibold text-[var(--text-strong)] transition active:bg-[var(--surface-subtle)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.div>
      </motion.div>
    </header>
  )
}

