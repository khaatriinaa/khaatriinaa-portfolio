import { useEffect, useRef } from 'react'

/**
 * Adds the `.visible` class to an element (and any `.reveal` children)
 * the first time it scrolls into view. Pairs with the `.reveal` CSS class.
 */
export function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const targets = el.classList.contains('reveal')
      ? [el, ...el.querySelectorAll<HTMLElement>('.reveal')]
      : [...el.querySelectorAll<HTMLElement>('.reveal')]

    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold },
    )

    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [threshold])

  return ref
}
