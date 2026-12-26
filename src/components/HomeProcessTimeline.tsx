import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { useLocale } from '../context/useLocale'
import { PROCESS_DETAILS, type PageRoute } from '../data/siteContent'
import { Reveal } from './Reveal'
import { SparkleSection } from './SparkleSection'

interface HomeProcessTimelineProps {
  onNavigate: (route: PageRoute) => void
  onSelectProcessStep?: (stepIndex: number) => void
}

export function HomeProcessTimeline({
  onNavigate,
  onSelectProcessStep,
}: HomeProcessTimelineProps) {
  const { copy } = useLocale()
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [scrollIndex, setScrollIndex] = useState(0)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const rowRefs = useRef<Array<HTMLAnchorElement | null>>([])
  const scrollIdxRef = useRef(0)

  const activeIndex = hoverIndex ?? scrollIndex

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useLayoutEffect(() => {
    if (reducedMotion) return

    function syncActiveRow() {
      const rows = rowRefs.current.filter(
        (el): el is HTMLAnchorElement => el !== null
      )
      if (rows.length === 0) return

      const focusY = window.innerHeight * 0.45
      let bestIdx = 0
      let bestDist = Infinity
      for (let i = 0; i < rows.length; i++) {
        const rect = rows[i].getBoundingClientRect()
        const center = rect.top + rect.height * 0.5
        const dist = Math.abs(center - focusY)
        if (dist < bestDist) {
          bestDist = dist
          bestIdx = i
        }
      }

      if (bestIdx !== scrollIdxRef.current) {
        scrollIdxRef.current = bestIdx
        setScrollIndex(bestIdx)
      }
    }

    syncActiveRow()

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        syncActiveRow()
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
  const activeStage = PROCESS_DETAILS[activeIndex] ?? PROCESS_DETAILS[0]
  const activeStepCopy = steps[activeIndex] ?? steps[0]

  return (
    <SparkleSection placement="top-right-filled">
      <section
        id="process"
        className="max-w-[1320px] mx-auto px-5 sm:px-10 py-24 sm:py-32 box-border"
      >
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <p className="eyebrow-label m-0 mb-4">
                {copy.home.processEyebrow}
              </p>
              <h2 className="m-0 font-heading font-bold text-[clamp(2rem,1.4rem+2.2vw,3.15rem)] leading-[1.08] tracking-[-0.025em]">
                {copy.home.processTitle}
              </h2>
            </div>

            <a
              href="/manufacturing"
              onClick={handleExploreClick}
              className="editorial-link tap-target text-[var(--text)]"
            >
              <span>{copy.hero.exploreManufacturing}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky Cross-Fading Stage Photograph */}
          <div className="lg:col-span-5 lg:sticky lg:top-[104px]">
            <div className="relative aspect-[4/3] w-full bg-[var(--bg-band)] overflow-hidden">
              {PROCESS_DETAILS.map((stage, idx) => {
                const isCurrent = idx === activeIndex
                const stageTitle = steps[idx]?.title ?? stage.photoLabel
                return (
                  <img
                    key={stage.id}
                    src={stage.image}
                    alt={stageTitle}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isCurrent
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                    }`}
                  />
                )
              })}
            </div>

            <div className="flex items-baseline justify-between gap-4 pt-4 text-[0.875rem]">
              <span className="font-medium text-[var(--text)]">
                <span className="text-[var(--accent-text)] tabular-nums mr-2">
                  {activeStage.number}
                </span>
                {activeStepCopy.title}
              </span>
              <span className="text-[var(--text-muted)] tabular-nums shrink-0">
                {activeStage.typicalTime}
              </span>
            </div>
          </div>

          {/* Crisp 6-Stage Vertical Ledger */}
          <div
            onMouseLeave={() => setHoverIndex(null)}
            className="lg:col-span-7 border-t border-[var(--border)]"
          >
            {steps.map((item, idx) => {
              const num = String(idx + 1).padStart(2, '0')
              const isActive = idx === activeIndex

              return (
                <a
                  key={item.step}
                  ref={(el) => {
                    rowRefs.current[idx] = el
                  }}
                  href="/manufacturing"
                  onMouseEnter={() => setHoverIndex(idx)}
                  onFocus={() => setHoverIndex(idx)}
                  onBlur={() => setHoverIndex(null)}
                  onClick={(e) => handleStepClick(e, idx)}
                  className={`group block py-6 sm:py-7 px-4 sm:px-6 border-b border-[var(--border)] border-l-2 transition-colors duration-200 ${
                    isActive
                      ? 'border-l-[var(--warm)] bg-[var(--surface)]'
                      : 'border-l-transparent hover:bg-[var(--surface)]/60'
                  }`}
                >
                  <div className="flex items-start gap-5 sm:gap-8">
                    <span
                      className={`font-heading font-semibold text-[0.9375rem] pt-1 tabular-nums transition-colors duration-200 shrink-0 ${
                        isActive
                          ? 'text-[var(--warm)]'
                          : 'text-[var(--text-muted)] group-hover:text-[var(--text)]'
                      }`}
                    >
                      {num}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h3 className="m-0 mb-1.5 font-heading font-semibold text-[1.25rem] sm:text-[1.375rem] leading-[1.2] tracking-[-0.015em] text-[var(--text)]">
                        {item.title}
                      </h3>
                      <p className="m-0 text-[0.9375rem] text-[var(--text-muted)] leading-[1.6] max-w-[52ch]">
                        {item.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`pt-1 text-[1.0625rem] shrink-0 transition-[transform,color] duration-200 ${
                        isActive
                          ? 'text-[var(--warm)] translate-x-1'
                          : 'text-[var(--text-muted)] group-hover:text-[var(--text)] group-hover:translate-x-1'
                      }`}
                    >
                      →
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>
    </SparkleSection>
  )
}
