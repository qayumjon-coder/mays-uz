import { useEffect, useRef, useState } from 'react'

interface CountUpValueProps {
  value: string
  durationMs?: number
}

function parseFormattedNumber(raw: string): {
  target: number
  suffix: string
  separator: string
} | null {
  const match = raw.match(/^([\d,\s]+)(.*)$/)
  if (!match) return null
  const digitsPart = match[1]
  const suffix = match[2] ?? ''
  const separator = digitsPart.includes(',')
    ? ','
    : digitsPart.includes(' ')
      ? ' '
      : ''
  const target = Number.parseInt(digitsPart.replace(/[,\s]/g, ''), 10)
  if (!Number.isFinite(target)) return null
  return { target, suffix, separator }
}

function formatWithSeparator(num: number, separator: string): string {
  const str = String(Math.round(num))
  if (!separator) return str
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
}

export function CountUpValue({
  value,
  durationMs = 1100,
}: CountUpValueProps) {
  const parsed = parseFormattedNumber(value)
  const spanRef = useRef<HTMLSpanElement>(null)
  const [animatedDisplay, setAnimatedDisplay] = useState<string | null>(null)
  const hasAnimatedRef = useRef(false)

  useEffect(() => {
    if (!parsed || hasAnimatedRef.current) return
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return
    }

    const el = spanRef.current
    if (!el) return

    let rafId = 0

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || hasAnimatedRef.current) {
          return
        }
        hasAnimatedRef.current = true
        observer.disconnect()

        const startTime = performance.now()
        const { target, suffix, separator } = parsed

        const tick = (now: number) => {
          const progress = Math.min(1, (now - startTime) / durationMs)
          // Smooth exponential ease-out
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
          const current = Math.round(target * eased)
          setAnimatedDisplay(`${formatWithSeparator(current, separator)}${suffix}`)

          if (progress < 1) {
            rafId = requestAnimationFrame(tick)
          } else {
            setAnimatedDisplay(null)
          }
        }

        rafId = requestAnimationFrame(tick)
      },
      { threshold: 0.25 }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [parsed, value, durationMs])

  return <span ref={spanRef}>{animatedDisplay ?? value}</span>
}
