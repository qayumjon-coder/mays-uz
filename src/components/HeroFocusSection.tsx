import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { useLocale } from '../context/useLocale'
import type { PageRoute } from '../data/siteContent'

interface HeroFocusSectionProps {
  onNavigate: (route: PageRoute) => void
  onScrollToTarget?: (selector: string) => void
}

interface FrameInsets {
  top: number
  right: number
  bottom: number
  left: number
}

interface ChapterWindow {
  enterStart: number
  enterEnd: number
  exitStart: number
  exitEnd: number
  holdCenter: number
}

const CHAPTER_WINDOWS: readonly ChapterWindow[] = [
  { enterStart: 0.0, enterEnd: 0.09, exitStart: 0.27, exitEnd: 0.36, holdCenter: 0.18 },
  { enterStart: 0.33, enterEnd: 0.43, exitStart: 0.62, exitEnd: 0.71, holdCenter: 0.52 },
  { enterStart: 0.68, enterEnd: 0.78, exitStart: 0.93, exitEnd: 1.0, holdCenter: 0.85 },
] as const

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val))
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function renderEditorialHeadline(headline: string) {
  const words = headline.split(' ')
  if (words.length < 3) return headline
  return (
    <>
      {words[0]}{' '}
      <span className="text-[var(--warm)]">{words[1]}</span>{' '}
      {words.slice(2).join(' ')}
    </>
  )
}

export function HeroFocusSection({
  onNavigate,
  onScrollToTarget,
}: HeroFocusSectionProps) {
  const { copy } = useLocale()
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [inFocus, setInFocus] = useState(false)
  const [activeChapter, setActiveChapter] = useState(0)

  const runwayRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<HTMLDivElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const bottomBandRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const bgImgRef = useRef<HTMLImageElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const progressBarWrapRef = useRef<HTMLDivElement>(null)
  const progressFillRef = useRef<HTMLDivElement>(null)

  const chapterSlideRefs = useRef<Array<HTMLDivElement | null>>([null, null, null])
  const chapterHeadRefs = useRef<Array<HTMLDivElement | null>>([null, null, null])
  const chapterBodyRefs = useRef<Array<HTMLDivElement | null>>([null, null, null])

  const baseInsetsRef = useRef<FrameInsets>({
    top: 80,
    right: 32,
    bottom: 80,
    left: 640,
  })
  const inFocusRef = useRef(false)
  const activeChapterRef = useRef(0)
  const scrollTargetFnRef = useRef(onScrollToTarget)

  useEffect(() => {
    scrollTargetFnRef.current = onScrollToTarget
  }, [onScrollToTarget])

  function handleRouteClick(
    event: MouseEvent<HTMLAnchorElement>,
    route: PageRoute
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
    onNavigate(route)
  }

  function handleExitFocus() {
    if (scrollTargetFnRef.current) {
      scrollTargetFnRef.current('#what-we-make')
      return
    }
    document
      .getElementById('what-we-make')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  function jumpToChapter(chapterIdx: number) {
    const runway = runwayRef.current
    const sticky = stickyRef.current
    const win = CHAPTER_WINDOWS[chapterIdx]
    if (!runway || !sticky || !win) return
    const maxTravel = Math.max(1, runway.offsetHeight - sticky.offsetHeight)
    const runwayTop = runway.getBoundingClientRect().top + window.scrollY
    const chapterProgress = 0.16 + win.holdCenter * (0.86 - 0.16)
    window.scrollTo({
      top: Math.round(runwayTop + maxTravel * chapterProgress),
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useLayoutEffect(() => {
    if (reducedMotion) return

    function measureAnchor() {
      const stickyEl = stickyRef.current
      const anchorEl = anchorRef.current
      if (!stickyEl || !anchorEl) return
      const s = stickyEl.getBoundingClientRect()
      const a = anchorEl.getBoundingClientRect()
      baseInsetsRef.current = {
        top: Math.max(0, a.top - s.top),
        right: Math.max(0, s.right - a.right),
        bottom: Math.max(0, s.bottom - a.bottom),
        left: Math.max(0, a.left - s.left),
      }
    }

    function applyProgress(progress: number) {
      const base = baseInsetsRef.current

      // Phase 1: Frame expands fast from Hero slot -> 100vw x 100svh (0 -> 0.16)
      const expandT = smoothstep(0, 0.16, progress)
      // Phase 3: Graceful exit frame pull-in at end of runway (0.86 -> 1.0)
      const exitT = smoothstep(0.86, 1, progress)

      const topInset =
        lerp(base.top, 0, expandT) + lerp(0, 18, exitT)
      const rightInset =
        lerp(base.right, 0, expandT) + lerp(0, 24, exitT)
      const bottomInset =
        lerp(base.bottom, 0, expandT) + lerp(0, 18, exitT)
      const leftInset =
        lerp(base.left, 0, expandT) + lerp(0, 24, exitT)

      if (frameRef.current) {
        frameRef.current.style.clipPath = `inset(${topInset.toFixed(1)}px ${rightInset.toFixed(1)}px ${bottomInset.toFixed(1)}px ${leftInset.toFixed(1)}px round 0px)`
      }

      // Subtle cinematic background slow zoom across Focus Mode
      if (bgImgRef.current) {
        const bgScale = lerp(1, 1.08, smoothstep(0.1, 0.9, progress))
        bgImgRef.current.style.transform = `scale(${bgScale.toFixed(4)})`
      }

      // Hero text fades and lifts out as frame claims full screen
      const textFade = 1 - smoothstep(0, 0.06, progress)
      const textLift = -28 * smoothstep(0, 0.14, progress)
      if (heroTextRef.current) {
        heroTextRef.current.style.opacity = String(textFade)
        heroTextRef.current.style.transform = `translate3d(0, ${textLift.toFixed(1)}px, 0)`
        heroTextRef.current.style.pointerEvents =
          textFade < 0.15 ? 'none' : 'auto'
      }

      if (bottomBandRef.current) {
        const bandDrop = 20 * smoothstep(0, 0.14, progress)
        bottomBandRef.current.style.opacity = String(textFade)
        bottomBandRef.current.style.transform = `translate3d(0, ${bandDrop.toFixed(1)}px, 0)`
      }

      if (anchorRef.current) {
        const borderFade = 1 - smoothstep(0, 0.05, progress)
        anchorRef.current.style.opacity = String(borderFade)
      }

      // Phase 2: Atmospheric dark blurred backdrop & scroll-choreographed chapters (0.16 -> 0.86)
      const scrimIn = smoothstep(0.08, 0.18, progress)
      const scrimOut = 1 - smoothstep(0.86, 0.98, progress)
      if (scrimRef.current) {
        scrimRef.current.style.opacity = String(scrimIn * scrimOut)
      }

      const contentIn = smoothstep(0.15, 0.21, progress)
      const contentOut = smoothstep(0.83, 0.89, progress)
      const contentAlpha = contentIn * (1 - contentOut)

      if (contentRef.current) {
        contentRef.current.style.opacity = String(contentAlpha)
        contentRef.current.style.pointerEvents =
          contentAlpha > 0.2 ? 'auto' : 'none'
      }

      const trackT = clamp((progress - 0.16) / (0.86 - 0.16), 0, 1)

      let strongestChapter = 0
      let strongestAlpha = -1

      for (let i = 0; i < CHAPTER_WINDOWS.length; i++) {
        const win = CHAPTER_WINDOWS[i]
        const slideEl = chapterSlideRefs.current[i]
        const headEl = chapterHeadRefs.current[i]
        const bodyEl = chapterBodyRefs.current[i]

        const inT = smoothstep(win.enterStart, win.enterEnd, trackT)
        const outT = smoothstep(win.exitStart, win.exitEnd, trackT)
        const alpha = inT * (1 - outT)

        if (alpha > strongestAlpha) {
          strongestAlpha = alpha
          strongestChapter = i
        }

        if (slideEl) {
          slideEl.style.opacity = alpha.toFixed(3)
          slideEl.style.visibility = alpha > 0.005 ? 'visible' : 'hidden'
          slideEl.style.pointerEvents = alpha > 0.45 ? 'auto' : 'none'

          // Soft depth-of-field blur only while entering/exiting; razor-sharp when centered
          const blurPx =
            alpha > 0.01 && alpha < 0.97 ? (1 - alpha) * 6 : 0
          slideEl.style.filter =
            blurPx > 0.15 ? `blur(${blurPx.toFixed(1)}px)` : 'none'
        }

        // Staggered heading motion: rises smoothly from +44px -> 0 -> -44px
        if (headEl) {
          const headY = lerp(44, 0, inT) + lerp(0, -44, outT)
          const headScale = lerp(0.975, 1, inT) * lerp(1, 0.97, outT)
          headEl.style.transform = `translate3d(0, ${headY.toFixed(1)}px, 0) scale(${headScale.toFixed(4)})`
        }

        // Staggered cards/grid motion: lags slightly behind heading on entrance (+74px) and leads slightly on exit (-66px)
        if (bodyEl) {
          const bodyInT = smoothstep(
            win.enterStart + 0.025,
            Math.min(win.exitStart, win.enterEnd + 0.03),
            trackT
          )
          const bodyOutT = smoothstep(
            Math.max(win.enterEnd, win.exitStart - 0.015),
            win.exitEnd,
            trackT
          )
          const bodyY = lerp(76, 0, bodyInT) + lerp(0, -68, bodyOutT)
          const bodyScale = lerp(0.96, 1, bodyInT) * lerp(1, 0.96, bodyOutT)
          const bodyAlpha = bodyInT * (1 - bodyOutT)
          bodyEl.style.opacity = bodyAlpha.toFixed(3)
          bodyEl.style.transform = `translate3d(0, ${bodyY.toFixed(1)}px, 0) scale(${bodyScale.toFixed(4)})`
        }
      }

      if (strongestChapter !== activeChapterRef.current) {
        activeChapterRef.current = strongestChapter
        setActiveChapter(strongestChapter)
      }

      if (progressBarWrapRef.current) {
        progressBarWrapRef.current.style.opacity = String(contentAlpha)
      }

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${trackT.toFixed(3)})`
      }

      const nextInFocus = progress >= 0.14 && progress <= 0.9
      if (nextInFocus !== inFocusRef.current) {
        inFocusRef.current = nextInFocus
        setInFocus(nextInFocus)
      }
    }

    function readRawProgress() {
      const runway = runwayRef.current
      const sticky = stickyRef.current
      if (!runway || !sticky) return 0
      const rect = runway.getBoundingClientRect()
      const maxTravel = Math.max(1, runway.offsetHeight - sticky.offsetHeight)
      return rect.top >= 0 ? 0 : clamp(-rect.top / maxTravel, 0, 1)
    }

    measureAnchor()
    applyProgress(readRawProgress())

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        applyProgress(readRawProgress())
      })
    }

    const onResize = () => {
      measureAnchor()
      applyProgress(readRawProgress())
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            onResize()
          })
        : null

    if (resizeObserver && stickyRef.current) {
      resizeObserver.observe(stickyRef.current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [reducedMotion])

  useEffect(() => {
    if (!inFocus) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        handleExitFocus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [inFocus])

  if (reducedMotion) {
    return (
      <section className="relative z-0 overflow-x-clip">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 pt-14 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center box-border">
          <div className="lg:col-span-6">
            <p className="eyebrow-label m-0 mb-5">
              {copy.hero.eyebrow}
            </p>
            <h1 className="m-0 mb-6 font-heading font-bold text-[clamp(2.25rem,1.5rem+3.2vw,4.25rem)] leading-[1.04] tracking-[-0.03em]">
              {renderEditorialHeadline(copy.hero.headline)}
            </h1>
            <p className="m-0 mb-9 text-[1.0625rem] text-[var(--text-muted)] max-w-[48ch] leading-[1.65]">
              {copy.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="/request-quote"
                onClick={(e) => handleRouteClick(e, '/request-quote')}
                className="btn-primary tap-target"
              >
                <span>{copy.common.requestQuote}</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#process"
                className="editorial-link tap-target text-[var(--text)]"
              >
                <span>{copy.hero.seeHowWeWork}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 w-full aspect-[4/3] bg-[var(--surface)] overflow-hidden">
            <img
              src="/images/hero-factory.jpg"
              alt={copy.hero.imgAlt}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={runwayRef}
      aria-label="Hero showcase"
      className="relative min-h-[640svh]"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-svh w-full overflow-hidden flex flex-col"
      >
        {/* Initial Hero Stage — Calm & Clean Split */}
        <div className="pointer-events-none relative w-full h-[calc(100svh-64px)] md:h-[calc(100svh-68px)] flex flex-col">
          <div className="flex-1 flex items-center">
            <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-10 pt-5 pb-4 md:py-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center box-border">
              <div
                ref={heroTextRef}
                className="lg:col-span-6 pointer-events-auto relative z-10 will-change-[transform,opacity]"
              >
                <p className="hero-enter eyebrow-label m-0 mb-4 sm:mb-5">
                  {copy.hero.eyebrow}
                </p>
                <h1 className="hero-enter hero-delay-1 m-0 mb-5 sm:mb-6 font-heading font-bold text-[clamp(2.15rem,1.45rem+3.1vw,4.35rem)] leading-[1.03] tracking-[-0.03em]">
                  {renderEditorialHeadline(copy.hero.headline)}
                </h1>
                <p className="hero-enter hero-delay-2 m-0 mb-7 sm:mb-9 text-[0.975rem] sm:text-[1.0625rem] text-[var(--text-muted)] max-w-[48ch] leading-[1.6]">
                  {copy.hero.subtitle}
                </p>
                <div className="hero-enter hero-delay-3 flex flex-wrap items-center gap-6">
                  <a
                    href="/request-quote"
                    onClick={(e) => handleRouteClick(e, '/request-quote')}
                    className="anim-btn btn-primary tap-target"
                  >
                    <span>{copy.common.requestQuote}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="#process"
                    className="editorial-link tap-target text-[var(--text)]"
                  >
                    <span>{copy.hero.seeHowWeWork}</span>
                  </a>
                </div>
              </div>

              {/* Sharp-edged full-bleed anchor slot for expanding scroll frame */}
              <div
                ref={anchorRef}
                aria-hidden="true"
                className="lg:col-span-6 relative z-10 w-full aspect-[4/3] max-h-[33svh] sm:max-h-[56svh] bg-[var(--surface)]"
              />
            </div>
          </div>

          {/* Minimal Bottom Strip */}
          <div
            ref={bottomBandRef}
            className="relative z-10 border-t border-[var(--border)] will-change-[transform,opacity]"
          >
            <div className="max-w-[1320px] mx-auto px-5 sm:px-10 py-4 flex flex-wrap gap-x-7 gap-y-2 items-center justify-between box-border">
              <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
                <span className="text-[0.75rem] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {copy.hero.whatWeMake}
                </span>
                {copy.home.products.map((product) => (
                  <span
                    key={product}
                    className="hidden md:inline text-[0.875rem] font-medium text-[var(--text)]"
                  >
                    {product}
                  </span>
                ))}
              </div>
              <span className="text-[0.75rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {copy.hero.scrollToExplore}
              </span>
            </div>
          </div>
        </div>

        {/* Expanding Clipped Photo & Atmospheric Blurred Backdrop (grows to 100vw x 100svh) */}
        <div
          ref={frameRef}
          className="absolute inset-0 z-20 pointer-events-none will-change-[clip-path]"
        >
          <img
            ref={bgImgRef}
            src="/images/hero-factory.jpg"
            alt={copy.hero.imgAlt}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[50%_75%] select-none will-change-transform"
          />

          <div
            ref={scrimRef}
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle at 50% 42%, rgba(15, 14, 13, 0.78) 0%, rgba(15, 14, 13, 0.90) 100%)',
            }}
            className="absolute inset-0 backdrop-blur-[7px]"
          />
        </div>

        {/* Full-screen Scroll-Choreographed Chapters — Continuous Staggered Depth Motion */}
        <div
          ref={contentRef}
          inert={!inFocus}
          style={{ opacity: 0 }}
          className="absolute inset-0 z-30 overflow-hidden px-5 sm:px-10 lg:px-14 pt-20 pb-20 box-border will-change-[opacity]"
        >
          <div className="relative w-full h-full max-w-[1200px] mx-auto">
            {/* Chapter 1: Facility & Production Pillars */}
            <div
              ref={(el) => {
                chapterSlideRefs.current[0] = el
              }}
              aria-hidden={activeChapter !== 0}
              style={{ opacity: 0, visibility: 'hidden' }}
              className="absolute inset-0 flex items-center will-change-[opacity,filter]"
            >
              <div className="w-full">
                <div
                  ref={(el) => {
                    chapterHeadRefs.current[0] = el
                  }}
                  className="will-change-transform"
                >
                  <p className="eyebrow-label m-0 mb-4 text-[#E0986E]">
                    {copy.hero.ch1Eyebrow}
                  </p>
                  <h2 className="m-0 mb-10 sm:mb-12 font-heading font-bold text-[clamp(1.85rem,1.2rem+2.5vw,3.35rem)] leading-[1.08] tracking-[-0.025em] text-[#FAF7F3] max-w-[780px]">
                    {copy.hero.ch1Title}
                  </h2>
                </div>

                <div
                  ref={(el) => {
                    chapterBodyRefs.current[0] = el
                  }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 will-change-[transform,opacity]"
                >
                  {copy.hero.highlights.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-[4px] border border-white/12 bg-white/[0.04] p-6 sm:p-7"
                    >
                      <p className="m-0 mb-3 text-[0.75rem] uppercase tracking-[0.14em] font-semibold text-[#E0986E]">
                        {item.step}
                      </p>
                      <h3 className="m-0 mb-2 font-heading font-semibold text-[1.25rem] text-[#FAF7F3]">
                        {item.title}
                      </h3>
                      <p className="m-0 text-[0.9375rem] text-[#D8D2C8] leading-[1.6]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chapter 2: Knitwear Lines */}
            <div
              ref={(el) => {
                chapterSlideRefs.current[1] = el
              }}
              aria-hidden={activeChapter !== 1}
              style={{ opacity: 0, visibility: 'hidden' }}
              className="absolute inset-0 flex items-center will-change-[opacity,filter]"
            >
              <div className="w-full">
                <div
                  ref={(el) => {
                    chapterHeadRefs.current[1] = el
                  }}
                  className="will-change-transform"
                >
                  <p className="eyebrow-label m-0 mb-4 text-[#E0986E]">
                    {copy.hero.ch2Eyebrow}
                  </p>
                  <h3 className="m-0 mb-10 sm:mb-12 font-heading font-bold text-[clamp(1.85rem,1.2rem+2.4vw,3.15rem)] leading-[1.08] tracking-[-0.025em] text-[#FAF7F3] max-w-[760px]">
                    {copy.hero.ch2Title}
                  </h3>
                </div>

                <div
                  ref={(el) => {
                    chapterBodyRefs.current[1] = el
                  }}
                  className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 will-change-[transform,opacity]"
                >
                  {copy.hero.garments.map((garment) => (
                    <div
                      key={garment.title}
                      className="rounded-[4px] border border-white/12 bg-white/[0.04] p-5 sm:p-6"
                    >
                      <h4 className="m-0 mb-1.5 font-heading font-semibold text-[1.1875rem] sm:text-[1.25rem] text-[#FAF7F3]">
                        {garment.title}
                      </h4>
                      <p className="m-0 text-[0.875rem] sm:text-[0.9375rem] text-[#D8D2C8] leading-[1.5]">
                        {garment.spec}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chapter 3: Scale, Quality & Direct Action */}
            <div
              ref={(el) => {
                chapterSlideRefs.current[2] = el
              }}
              aria-hidden={activeChapter !== 2}
              style={{ opacity: 0, visibility: 'hidden' }}
              className="absolute inset-0 flex items-center will-change-[opacity,filter]"
            >
              <div className="w-full">
                <div
                  ref={(el) => {
                    chapterHeadRefs.current[2] = el
                  }}
                  className="will-change-transform"
                >
                  <p className="eyebrow-label m-0 mb-4 text-[#E0986E]">
                    {copy.hero.ch3Eyebrow}
                  </p>
                  <h3 className="m-0 mb-10 sm:mb-12 font-heading font-bold text-[clamp(1.85rem,1.2rem+2.4vw,3.15rem)] leading-[1.08] tracking-[-0.025em] text-[#FAF7F3] max-w-[740px]">
                    {copy.hero.ch3Title}
                  </h3>
                </div>

                <div
                  ref={(el) => {
                    chapterBodyRefs.current[2] = el
                  }}
                  className="will-change-[transform,opacity]"
                >
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-10">
                    {copy.hero.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-[4px] border border-white/12 bg-white/[0.04] p-5 sm:p-6"
                      >
                        <p className="m-0 font-heading font-bold text-[clamp(1.75rem,1.2rem+1.8vw,2.65rem)] text-[#FAF7F3] leading-[1.1] tabular-nums">
                          {metric.value}
                        </p>
                        <p className="m-0 mt-2 text-[0.875rem] text-[#D8D2C8] leading-[1.45]">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    <a
                      href="/request-quote"
                      onClick={(e) => handleRouteClick(e, '/request-quote')}
                      className="anim-btn tap-target inline-flex items-center gap-2.5 rounded-[2px] bg-[#FAF7F3] hover:bg-[#E7E0D5] text-[#141413] font-medium text-[0.875rem] px-6 py-3.5"
                    >
                      <span>{copy.common.requestQuote}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                    <a
                      href="/manufacturing"
                      onClick={(e) => handleRouteClick(e, '/manufacturing')}
                      className="editorial-link tap-target text-[#FAF7F3]"
                    >
                      <span>{copy.hero.exploreManufacturing}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pinned Bottom Chapter Navigation & Progress HUD */}
        <div
          ref={progressBarWrapRef}
          inert={!inFocus}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 bottom-5 sm:bottom-7 z-30 px-5 sm:px-10 lg:px-14"
        >
          <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
            <div className="pointer-events-auto flex items-center gap-4 text-[0.75rem] uppercase tracking-[0.1em] text-[#D8D2C8] rounded-[4px] border border-white/14 bg-[#0F0E0D]/80 backdrop-blur-md px-4 py-2">
              <div className="flex items-center gap-2">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-current={activeChapter === idx ? 'step' : undefined}
                    className={`cursor-pointer border-0 bg-transparent px-1.5 py-0.5 font-heading font-semibold tabular-nums transition-colors ${
                      activeChapter === idx
                        ? 'text-[#E0986E]'
                        : 'text-white/45 hover:text-white/80'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
              <div className="h-[1px] w-24 sm:w-40 bg-white/20 overflow-hidden">
                <div
                  ref={progressFillRef}
                  style={{ transform: 'scaleX(0)' }}
                  className="h-full w-full origin-left bg-[#E0986E]"
                />
              </div>
              <span className="hidden sm:inline text-white/60">
                {copy.hero.focusHint}
              </span>
            </div>
          </div>
        </div>

        {/* Clean Escape Hatch from Focus Mode */}
        {inFocus && (
          <button
            type="button"
            onClick={handleExitFocus}
            className="anim-btn tap-target absolute top-[84px] right-5 sm:right-10 z-40 cursor-pointer rounded-[4px] border border-white/22 bg-[#0F0E0D]/80 backdrop-blur-md px-4 py-2 text-[0.8125rem] font-medium text-[#FAF7F3] hover:border-[#E0986E]"
          >
            {copy.hero.exitFocus}
          </button>
        )}
      </div>
    </section>
  )
}
