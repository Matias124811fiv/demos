import { useEffect, useRef } from 'react'

export function prefiereMenosMovimiento() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Devuelve un ref. Cuando el elemento entra en pantalla le agrega la clase
 * `is-visible` (la transición vive en index.css). Usa IntersectionObserver,
 * así que no suma dependencias ni peso al bundle.
 */
export function useReveal({ threshold = 0.15, once = true } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Sin observer o con movimiento reducido: se muestra de una.
    if (typeof IntersectionObserver === 'undefined' || prefiereMenosMovimiento()) {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once])

  return ref
}

export default useReveal
