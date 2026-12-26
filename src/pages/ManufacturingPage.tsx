import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import { PROCESS_DETAILS, type PageRoute } from '../data/siteContent'
import { TEXTILE_CONTENT } from '../data/textileContent'

interface ManufacturingPageProps {
  initialStep?: number
  onNavigate?: (route: PageRoute) => void
  onScrollToY?: (y: number, immediate?: boolean) => void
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
  const { locale, copy } = useLocale()
  const processJumpLabel = TEXTILE_CONTENT[locale].processJumpLabel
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
          <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-16 pb-12 box-border">
            <p className="eyebrow-label m-0 mb-4">
              {copy.processPage.eyebrow}
            </p>
            <h1 className="m-0 mb-5 font-heading font-bold text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.04] tracking-[-0.03em] max-w-[840px]">
              {copy.processPage.title}
            </h1>
            <p className="m-0 text-[1.125rem] text-[var(--text-muted)] max-w-[60ch]">
              {copy.processPage.subtitle}
            </p>
          </section>
        </SparkleSection>

        {PROCESS_DETAILS.map((stage, idx) => {
          const stageCopy = copy.processPage.steps[idx]
          const isReversed = idx % 2 === 1

          return (
            <SparkleSection key={stage.id}>
              <section
                id={`process-stage-${stage.id}`}
                className={`max-w-[1360px] mx-auto px-5 sm:px-10 py-14 sm:py-24 box-border flex flex-wrap gap-8 sm:gap-16 items-center border-t border-[var(--border)] ${
                  isReversed ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  data-picture-slot=""
                  className="textile-weave-surface flex-[1_1_460px] min-w-0 w-full aspect-[4/3] bg-[var(--surface)] border border-[var(--border)] overflow-hidden"
                >
                  <img
                    src={stage.image}
                    alt={stageCopy.title}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    loading={idx === 0 ? undefined : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="flex-[1_1_360px] min-w-0 w-full">
                  <p
                    aria-hidden="true"
                    className="m-0 mb-2 font-heading font-bold text-[clamp(3.25rem,2rem+4.5vw,6rem)] leading-none tracking-[-0.04em] text-[var(--warm)] tabular-nums"
                  >
                    {stage.number}
                  </p>
                  <h2 className="m-0 mb-4 font-heading font-bold text-[clamp(1.85rem,1.3rem+2vw,2.75rem)] leading-[1.08] tracking-[-0.02em]">
                    {stageCopy.title}
                  </h2>
                  <p className="m-0 mb-6 text-[1.0625rem] text-[var(--text-muted)] max-w-[46ch] leading-[1.65]">
                    {stageCopy.description}
                  </p>
                  <p className="m-0 pt-4 border-t border-[var(--border)] text-[0.9375rem] text-[var(--text-muted)]">
                    {copy.processPage.typicalTimeLabel}{' '}
                    <strong className="font-semibold text-[var(--text)]">
                      {stage.typicalTime}
                    </strong>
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
        <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-16 sm:pt-20 pb-10 sm:pb-12 box-border border-b border-[var(--border)]">
          <p className="hero-enter eyebrow-label m-0 mb-4">
            {copy.processPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-bold text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.04] tracking-[-0.03em] max-w-[860px]">
            {copy.processPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[1.0625rem] sm:text-[1.125rem] text-[var(--text-muted)] max-w-[60ch]">
            {copy.processPage.subtitle}
          </p>
        </section>
      </SparkleSection>

      {/* Pinned Focus Mode Runway with Smooth Cross-Fade (Preserved 100%) */}
      <div
        ref={runwayRef}
        aria-label={copy.processPage.eyebrow}
        className="relative min-h-[420svh]"
      >
        <div
          ref={stickyRef}
          className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[100px] md:pt-[88px] pb-6 md:pb-8 box-border"
        >
          {/* Stacked Cross-Fading Stages */}
          <div className="relative flex-1 w-full">
            {PROCESS_DETAILS.map((stage, idx) => {
              const stageCopy = copy.processPage.steps[idx]
              const isReversed = idx % 2 === 1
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
                    className={`w-full max-w-[1360px] mx-auto px-5 sm:px-10 box-border flex flex-wrap gap-6 sm:gap-16 items-center ${
                      isReversed ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      data-picture-slot=""
                      className="textile-weave-surface flex-[1_1_460px] min-w-0 w-full aspect-[16/9] sm:aspect-[4/3] bg-[var(--surface)] border border-[var(--border)] overflow-hidden"
                    >
                      <img
                        src={stage.image}
                        alt={stageCopy.title}
                        fetchPriority={idx === 0 ? 'high' : 'low'}
                        loading={idx === 0 ? undefined : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="flex-[1_1_360px] min-w-0 w-full">
                      <p
                        aria-hidden="true"
                        className="m-0 mb-2 font-heading font-bold text-[clamp(2.75rem,2rem+4vw,5.75rem)] leading-none tracking-[-0.04em] text-[var(--warm)] tabular-nums"
                      >
                        {stage.number}
                      </p>
                      <h2 className="m-0 mb-3 sm:mb-4 font-heading font-bold text-[clamp(1.65rem,1.25rem+1.8vw,2.75rem)] leading-[1.08] tracking-[-0.02em]">
                        {stageCopy.title}
                      </h2>
                      <p className="m-0 mb-4 sm:mb-6 text-[0.975rem] sm:text-[1.0625rem] text-[var(--text-muted)] max-w-[46ch] leading-[1.65]">
                        {stageCopy.description}
                      </p>
                      <p className="m-0 pt-4 border-t border-[var(--border)] text-[0.9375rem] text-[var(--text-muted)]">
                        {copy.processPage.typicalTimeLabel}{' '}
                        <strong className="font-semibold text-[var(--text)]">
                          {stage.typicalTime}
                        </strong>
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Clickable 01-06 Architectural Stage Jump Bar */}
          <nav
            aria-label={processJumpLabel}
            className="relative z-20 w-full max-w-[1360px] mx-auto px-5 sm:px-10 pt-3 box-border"
          >
            <div className="flex flex-wrap items-center border border-[var(--border)] bg-[var(--surface)]/92 backdrop-blur-md divide-x divide-[var(--border)] w-fit">
              {PROCESS_DETAILS.map((stage, idx) => {
                const isActive = idx === activeIndex
                const stageCopy = copy.processPage.steps[idx]
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => scrollToStage(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`cursor-pointer inline-flex items-center gap-2 px-3.5 py-2.5 text-[0.8125rem] transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)] font-medium'
                        : 'bg-transparent text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-band)]'
                    }`}
                  >
                    <span className="font-heading font-semibold tabular-nums">
                      {stage.number}
                    </span>
                    <span className="hidden md:inline">{stageCopy.title}</span>
                  </button>
                )
              })}
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}
