import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from 'react'
import { useLocale } from '../context/useLocale'
import type { PageRoute } from '../data/siteContent'
import { Reveal } from './Reveal'
import { SparkleSection } from './SparkleSection'
import { useParallaxFallback } from './useParallaxFallback'

interface HomeProcessTimelineProps {
  onNavigate: (route: PageRoute) => void
  onSelectProcessStep?: (stepIndex: number) => void
}

const COLUMN_PARALLAX = [
  { from: 22, to: -14 },
  { from: 60, to: -32 },
] as const

export function HomeProcessTimeline({
  onNavigate,
  onSelectProcessStep,
}: HomeProcessTimelineProps) {
  const { copy } = useLocale()
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [activeIndex, setActiveIndex] = useState(0)

  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([])
  const activeIdxRef = useRef(0)

  useParallaxFallback(sectionRef)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useLayoutEffect(() => {
    if (reducedMotion) return

    function syncActiveCard() {
      const cards = cardRefs.current.filter(
        (el): el is HTMLAnchorElement => el !== null
      )
      if (cards.length === 0) return

      const focusY = window.innerHeight * 0.46
      let bestIdx = 0
      let bestDist = Infinity
      for (let i = 0; i < cards.length; i++) {
        const rect = cards[i].getBoundingClientRect()
        const center = rect.top + rect.height * 0.5
        const dist = Math.abs(center - focusY)
        if (dist < bestDist) {
          bestDist = dist
          bestIdx = i
        }
      }

      if (bestIdx !== activeIdxRef.current) {
        activeIdxRef.current = bestIdx
        setActiveIndex(bestIdx)
      }
    }

    syncActiveCard()

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        syncActiveCard()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reducedMotion])

  function handleStepClick(
    event: MouseEvent<HTMLAnchorElement>,
    idx: number
  ) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    event.preventDefault()
    if (onSelectProcessStep) {
      onSelectProcessStep(idx)
    } else {
      onNavigate('/manufacturing')
    }
  }

  function handleExploreClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    event.preventDefault()
    onNavigate('/manufacturing')
  }

  const steps = copy.home.processSteps

  return (
    <SparkleSection placement="top-right-filled">
      <section
        ref={sectionRef}
        id="process"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-24 pb-20 box-border"
      >
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <p className="m-0 mb-3 text-[14px] text-[var(--accent-text)] font-medium">
                {copy.home.processEyebrow}
              </p>
              <h2 className="m-0 mb-4 font-heading font-extrabold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em]">
                {copy.home.processTitle}
              </h2>
              <p className="m-0 text-[16px] text-[var(--text-muted)] max-w-[540px]">
                {copy.home.processSubtitle}
              </p>
            </div>

            <a
              href="/manufacturing"
              onClick={handleExploreClick}
              className="anim-btn tap-target inline-flex items-center gap-2 border border-[var(--border-strong)] hover:border-[var(--accent)] rounded-[12px] px-5 py-3 text-[15px] font-medium text-[var(--text)]"
            >
              <span>{copy.hero.exploreManufacturing}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {steps.map((item, idx) => {
            const num = String(idx + 1).padStart(2, '0')
            const isRightCol = idx % 2 === 1
            const isActive = !reducedMotion && idx === activeIndex
            const colParallax = COLUMN_PARALLAX[idx % 2]

            return (
              <div
                key={item.step}
                data-parallax-from={colParallax.from}
                data-parallax-to={colParallax.to}
                style={
                  {
                    '--parallax-from': `${colParallax.from}px`,
                    '--parallax-to': `${colParallax.to}px`,
                  } as CSSProperties
                }
                className={`parallax-layer ${isRightCol ? 'md:mt-10' : ''}`}
              >
                <a
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  href="/manufacturing"
                  onClick={(e) => handleStepClick(e, idx)}
                  className={`group anim-card block rounded-[24px] border bg-[var(--surface)] p-6 sm:p-8 transition-all duration-300 ${
                    isActive
                      ? 'border-[var(--accent)] shadow-[0_14px_34px_-18px_color-mix(in_srgb,var(--accent)_45%,transparent)]'
                      : 'border-[var(--border)] hover:border-[var(--accent)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-[10px] font-heading font-bold text-[14px] transition-colors duration-300 ${
                          isActive
                            ? 'bg-[var(--accent)] text-white'
                            : 'bg-[var(--bg-band)] text-[var(--accent-text)]'
                        }`}
                      >
                        {num}
                      </span>
                      <span className="text-[14px] font-medium text-[var(--text-muted)]">
                        {item.step}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent-text)] opacity-85 group-hover:opacity-100">
                      <span>{copy.home.processStageCta}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </div>

                  <h3 className="m-0 mb-2 font-heading font-semibold text-[22px] sm:text-[24px] text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[16px] text-[var(--text-muted)] leading-[1.6]">
                    {item.description}
                  </p>
                </a>
              </div>
            )
          })}
        </div>
      </section>
    </SparkleSection>
  )
}
