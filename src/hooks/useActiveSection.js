import { useEffect, useMemo, useState } from 'react'
import { NAV_LINKS } from '../data/nav.js'

export default function useActiveSection() {
  const sectionIds = useMemo(() => ['top', ...NAV_LINKS.map((l) => l.id)], [])
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    // This must match our layout: fixed navbar + scroll-mt-24.
    const NAV_OFFSET_PX = 96
    const BOTTOM_EPS_PX = 2
    let raf = 0

    const compute = () => {
      raf = 0

      // If user has a hash, prefer it when it's near the top.
      const hash = (window.location.hash || '').replace('#', '')
      if (hash && sectionIds.includes(hash)) {
        const el = document.getElementById(hash)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= NAV_OFFSET_PX + 6 && top >= -NAV_OFFSET_PX * 0.5) {
            setActiveId(hash)
            return
          }
        }
      }

      // If we're at the bottom, the last section may never reach the offset.
      // In that case, force the last section as active.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - BOTTOM_EPS_PX
      if (atBottom) {
        setActiveId(elements[elements.length - 1].id)
        return
      }

      const anchorY = NAV_OFFSET_PX + 6

      // Prefer the section that actually occupies the anchor line.
      for (const el of elements) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= anchorY && rect.bottom > anchorY) {
          setActiveId(el.id)
          return
        }
      }

      // Fallback: pick the last section whose top crossed the anchor.
      let current = elements[0]?.id ?? 'top'
      for (const el of elements) {
        const top = el.getBoundingClientRect().top
        if (top <= anchorY) current = el.id
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        compute()
        raf = 0
      })
    }

    const onHashChange = () => compute()

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('hashchange', onHashChange)

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [sectionIds])

  return activeId
}

