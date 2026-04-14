import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'portfolio_theme'

function getSystemTheme() {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia?.('(prefers-color-scheme: light)')?.matches
    ? 'light'
    : 'dark'
}

function applyTheme(theme) {
  const root = document.documentElement
  if (theme === 'light') root.setAttribute('data-theme', 'light')
  else root.removeAttribute('data-theme')
}

export default function useTheme() {
  const initial = useMemo(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored === 'light' || stored === 'dark') return stored
    } catch {
      // ignore
    }
    return getSystemTheme()
  }, [])

  const [theme, setTheme] = useState(initial)

  useEffect(() => {
    applyTheme(theme)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // ignore
    }
  }, [theme])

  useEffect(() => {
    // Follow OS theme only if user hasn't explicitly chosen.
    // If localStorage is blocked or missing, we still update on changes.
    const media = window.matchMedia?.('(prefers-color-scheme: light)')
    if (!media) return

    const onChange = () => {
      let stored = null
      try {
        stored = localStorage.getItem(STORAGE_KEY)
      } catch {
        // ignore
      }
      if (stored === 'light' || stored === 'dark') return
      setTheme(media.matches ? 'light' : 'dark')
    }

    media.addEventListener?.('change', onChange)
    return () => media.removeEventListener?.('change', onChange)
  }, [])

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return { theme, setTheme, toggle }
}

