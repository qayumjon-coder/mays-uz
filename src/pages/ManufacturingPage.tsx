import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SparkleSection, type SparklePlacement } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import { PROCESS_DETAILS, type PageRoute } from '../data/siteContent'

interface ManufacturingPageProps {
  initialStep?: number
  onNavigate?: (route: PageRoute) => void
  onScrollToY?: (y: number, immediate?: boolean) => void
}

const STAR_PATH =
  'M12 0C12.6 7 17 11.4 24 12C17 12.6 12.6 17 12 24C11.4 17 7 12.6 0 12C7 11.4 11.4 7 12 0Z'

const STAGE_PLACEMENTS: SparklePlacement[] = [
  'bottom-right-outline',
  'top-right-filled',
  'bottom-left-outline',
  'top-left-filled',
  'bottom-right-outline',
  'top-right-filled',
]

const SPARKLE_POSITIONS: Record<
  SparklePlacement,
  { className: string; baseRotate: number; filled: boolean }
> = {
  'top-left-filled': {
    className: 'top-0 left-0 -translate-x-1/2 -translate-y-[15%]',
    baseRotate: -18,
    filled: true,
  },
  'bottom-right-outline': {
    className: 'bottom-0 right-0 translate-x-1/2 translate-y-[15%]',
    baseRotate: 14,
    filled: false,
  },
  'top-right-filled': {
    className: 'top-0 right-0 translate-x-1/2 -translate-y-[15%]',
    baseRotate: 20,
    filled: true,
  },
  'bottom-left-outline': {
    className: 'bottom-0 left-0 -translate-x-1/2 translate-y-[15%]',
    baseRotate: -12,
    filled: false,
  },
}

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val))
}

const STAGE_COUNT = PROCESS_DETAILS.length
const LAST_INDEX = STAGE_COUNT - 1

export function ManufacturingPage({
  initialStep = 0,
  onScrollToY,
}: ManufacturingPageProps) {
  const { copy } = useLocale()
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const clampedInitial = Math.min(LAST_INDEX, Math.max(0, initialStep))
  const [activeIndex, setActiveIndex] = useState<number>(clampedInitial)

  const runwayRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const activeIndexRef = useRef<number>(clampedInitial)
  const scrollToYRef = useRef(onScrollToY)

  useEffect(() => {
    scrollToYRef.current = onScrollToY
  }, [onScrollToY])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  function scrollToStage(index: number, immediate = false) {
    const runway = runwayRef.current
    const sticky = stickyRef.current
    if (!runway || !sticky) return
    const maxTravel = Math.max(1, runway.offsetHeight - sticky.offsetHeight)
    const runwayTop = runway.getBoundingClientRect().top + window.scrollY
    const targetProgress = (index + 0.5) / STAGE_COUNT
    const targetY = Math.round(runwayTop + maxTravel * targetProgress)

    if (scrollToYRef.current) {
      scrollToYRef.current(targetY, immediate)
    } else {
      window.scrollTo({
        top: targetY,
        behavior: immediate ? 'auto' : 'smooth',
      })
    }
  }

  useLayoutEffect(() => {
    if (reducedMotion) return

    function readTriggeredIndex() {
      const runway = runwayRef.current
      const sticky = stickyRef.current
      if (!runway || !sticky) return 0
      const rect = runway.getBoundingClientRect()
      const maxTravel = Math.max(1, runway.offsetHeight - sticky.offsetHeight)
      const progress = rect.top >= 0 ? 0 : clamp(-rect.top / maxTravel, 0, 1)
      return Math.min(LAST_INDEX, Math.floor(progress * STAGE_COUNT))
    }

    function syncStage() {
      const nextIdx = readTriggeredIndex()
      if (nextIdx === activeIndexRef.current) return
      activeIndexRef.current = nextIdx
      setActiveIndex(nextIdx)
    }

    if (clampedInitial > 0) {
      const jumpRaf = requestAnimationFrame(() => {
        scrollToStage(clampedInitial, true)
        syncStage()
      })
      let rafId = 0
      const onScroll = () => {
        if (rafId) return
        rafId = requestAnimationFrame(() => {
          rafId = 0
          syncStage()
        })
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
      return () => {
        cancelAnimationFrame(jumpRaf)
        if (rafId) cancelAnimationFrame(rafId)
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    }

    syncStage()

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        syncStage()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reducedMotion, clampedInitial])

  if (reducedMotion) {
    return (
      <>
        <SparkleSection placement="top-left-filled">
          <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-12 box-border">
            <p className="m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
              {copy.processPage.eyebrow}
            </p>
            <h1 className="m-0 mb-5 font-heading font-extrabold text-[clamp(34px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em] max-w-[820px]">
              {copy.processPage.title}
            </h1>
            <p className="m-0 text-[18px] text-[var(--text-muted)] max-w-[640px]">
              {copy.processPage.subtitle}
            </p>
          </section>
        </SparkleSection>

        {PROCESS_DETAILS.map((stage, idx) => {
          const stageCopy = copy.processPage.steps[idx]
          const isReversed = idx % 2 === 1

          return (
            <SparkleSection key={stage.id} placement={STAGE_PLACEMENTS[idx]}>
              <section
                id={`process-stage-${stage.id}`}
                className={`max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-[88px] box-border flex flex-wrap gap-8 sm:gap-14 items-center ${
                  isReversed ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  data-picture-slot=""
                  className="flex-[1_1_420px] min-w-0 w-full aspect-[4/3] bg-[var(--surface)] border border-[var(--border)] rounded-[28px] flex items-center justify-center text-[var(--text-muted)] text-[14px]"
                >
                  {stage.photoLabel}
                </div>

                <div className="flex-[1_1_360px] min-w-0 w-full">
                  <p
                    aria-hidden="true"
                    className="m-0 mb-2 font-heading font-extrabold text-[clamp(56px,8vw,104px)] leading-none tracking-[-0.04em] text-[var(--accent-text)]"
                  >
                    {stage.number}
                  </p>
                  <h2 className="m-0 mb-4 font-heading font-extrabold text-[clamp(30px,3.6vw,44px)] leading-[1.1] tracking-[-0.02em]">
                    {stageCopy.title}
                  </h2>
                  <p className="m-0 mb-5 text-[18px] text-[var(--text-muted)] max-w-[460px]">
                    {stageCopy.description}
                  </p>
                  <p className="m-0 text-[15px] text-[var(--text-muted)]">
                    {copy.processPage.typicalTimeLabel} {stage.typicalTime}
                  </p>
                </div>
              </section>
            </SparkleSection>
          )
        })}
      </>
    )
  }

  return (
    <>
      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 sm:pt-16 pb-10 sm:pb-12 box-border">
          <p className="hero-enter m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
            {copy.processPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-extrabold text-[clamp(34px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em] max-w-[820px]">
            {copy.processPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[18px] text-[var(--text-muted)] max-w-[640px]">
            {copy.processPage.subtitle}
          </p>
        </section>
      </SparkleSection>

      {/* Pinned Focus Mode Runway with Smooth Cross-Fade */}
      <div
        ref={runwayRef}
        aria-label={copy.processPage.eyebrow}
        className="relative min-h-[420svh]"
      >
        <div
          ref={stickyRef}
          className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-center pt-[186px] md:pt-[88px] pb-8 md:pb-10 box-border"
        >
          {/* Stacked Cross-Fading Stages */}
          <div className="relative flex-1 w-full">
            {PROCESS_DETAILS.map((stage, idx) => {
              const stageCopy = copy.processPage.steps[idx]
              const isReversed = idx % 2 === 1
              const placement = STAGE_PLACEMENTS[idx]
              const sparkleCfg = SPARKLE_POSITIONS[placement]
              const isCurrent = idx === activeIndex
              const offsetY = isCurrent ? 0 : idx < activeIndex ? -18 : 18
              const scaleVal = isCurrent ? 1 : 0.98

              return (
                <div
                  key={stage.id}
                  id={`process-stage-${stage.id}`}
                  inert={!isCurrent}
                  aria-hidden={!isCurrent}
                  style={{
                    opacity: isCurrent ? 1 : 0,
                    transform: `translate3d(0, ${offsetY}px, 0) scale(${scaleVal})`,
                  }}
                  className={`absolute inset-0 flex items-center overflow-hidden transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${
                    isCurrent ? 'z-10 pointer-events-auto' : 'z-0 pointer-events-none'
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute -z-10 h-auto aspect-square w-[clamp(160px,22vw,300px)] transition-transform duration-700 ${sparkleCfg.className}`}
                    style={{
                      transform: `rotate(${sparkleCfg.baseRotate + (isCurrent ? 0 : 12)}deg)`,
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="w-full h-full"
                    >
                      {sparkleCfg.filled ? (
                        <path
                          fill="#2F6BFF"
                          style={{ fillOpacity: 'var(--star-fill-opacity)' }}
                          d={STAR_PATH}
                        />
                      ) : (
                        <path
                          fill="none"
                          stroke="var(--star-stroke-color)"
                          style={{ strokeOpacity: 'var(--star-stroke-opacity)' }}
                          strokeWidth={2}
                          vectorEffect="non-scaling-stroke"
                          d={STAR_PATH}
                        />
                      )}
                    </svg>
                  </div>

                  <div
                    className={`w-full max-w-[1200px] mx-auto px-5 sm:px-8 box-border flex flex-wrap gap-4 sm:gap-14 items-center ${
                      isReversed ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      data-picture-slot=""
                      className="flex-[1_1_420px] min-w-0 w-full aspect-[16/9] sm:aspect-[4/3] bg-[var(--surface)] border border-[var(--border)] rounded-[24px] sm:rounded-[28px] flex items-center justify-center text-[var(--text-muted)] text-[14px]"
                    >
                      {stage.photoLabel}
                    </div>

                    <div className="flex-[1_1_360px] min-w-0 w-full">
                      <p
                        aria-hidden="true"
                        className="m-0 mb-1.5 sm:mb-2 font-heading font-extrabold text-[clamp(44px,8vw,104px)] leading-none tracking-[-0.04em] text-[var(--accent-text)]"
                      >
                        {stage.number}
                      </p>
                      <h2 className="m-0 mb-2.5 sm:mb-4 font-heading font-extrabold text-[clamp(26px,3.6vw,44px)] leading-[1.1] tracking-[-0.02em]">
                        {stageCopy.title}
                      </h2>
                      <p className="m-0 mb-3 sm:mb-5 text-[15px] sm:text-[18px] text-[var(--text-muted)] max-w-[460px]">
                        {stageCopy.description}
                      </p>
                      <p className="m-0 text-[14px] sm:text-[15px] text-[var(--text-muted)]">
                        {copy.processPage.typicalTimeLabel} {stage.typicalTime}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}
