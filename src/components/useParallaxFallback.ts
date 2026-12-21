import { useEffect, type RefObject } from 'react'

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

/**
 * Scroll-driven parallax fallback for browsers without native CSS
 * `animation-timeline: view()` + `animation-range: entry` support.
 */
export function useParallaxFallback(
  containerRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
      return
    }

    const container = containerRef.current
    if (!container) return

    const layers = Array.from(
      container.querySelectorAll<HTMLElement>('.parallax-layer')
    )
    if (layers.length === 0) return

    let rafId = 0
    let active = false

    const update = () => {
      const vh = window.innerHeight || 1
      for (const layer of layers) {
        const fromVal = parseFloat(layer.dataset.parallaxFrom ?? '28')
        const toVal = parseFloat(layer.dataset.parallaxTo ?? '-20')
        const rect = layer.getBoundingClientRect()
        const total = vh + rect.height
        const t = total > 0 ? clamp01((vh - rect.top) / total) : 0.5
        const y = lerp(fromVal, toVal, t)
        layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
      }
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        update()
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting)
        if (visible && !active) {
          active = true
          update()
          window.addEventListener('scroll', onScroll, { passive: true })
          window.addEventListener('resize', onScroll, { passive: true })
        } else if (!visible && active) {
          active = false
          window.removeEventListener('scroll', onScroll)
          window.removeEventListener('resize', onScroll)
        }
      },
      { threshold: 0 }
    )

    observer.observe(container)

    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      for (const layer of layers) {
        layer.style.transform = ''
      }
    }
  }, [containerRef])
}
