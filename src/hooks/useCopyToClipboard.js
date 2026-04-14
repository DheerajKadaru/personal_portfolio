import { useCallback, useRef, useState } from 'react'

export default function useCopyToClipboard({ timeoutMs = 1400 } = {}) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  const copy = useCallback(
    async (text) => {
      if (!text) return false

      try {
        await navigator.clipboard.writeText(text)
      } catch {
        try {
          const el = document.createElement('textarea')
          el.value = text
          el.setAttribute('readonly', '')
          el.style.position = 'absolute'
          el.style.left = '-9999px'
          document.body.appendChild(el)
          el.select()
          document.execCommand('copy')
          document.body.removeChild(el)
        } catch {
          return false
        }
      }

      setCopied(true)
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), timeoutMs)
      return true
    },
    [timeoutMs],
  )

  return { copied, copy }
}

