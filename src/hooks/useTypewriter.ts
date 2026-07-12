import { useEffect, useState } from 'react'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Reveals `text` one character at a time, once, starting the moment the
 * component mounts. Returns how many characters are currently shown and
 * whether typing has finished. Skips straight to the full text for users
 * who prefer reduced motion.
 */
export function useTypewriter(text: string, speed = 45) {
  const [length, setLength] = useState(() => (prefersReducedMotion() ? text.length : 0))

  useEffect(() => {
    if (prefersReducedMotion()) return

    let i = 0
    const id = setInterval(() => {
      i += 1
      setLength(i)
      if (i >= text.length) clearInterval(id)
    }, speed)

    return () => clearInterval(id)
  }, [text, speed])

  return { length, done: length >= text.length }
}
