import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { PRODUCTS, type PageRoute } from '../data/siteContent'

interface HeroFocusSectionProps {
  onNavigate: (route: PageRoute) => void
  onScrollToTarget?: (selector: string) => void
}

const STAR_PATH =
  'M12 0C12.6 7 17 11.4 24 12C17 12.6 12.6 17 12 24C11.4 17 7 12.6 0 12C7 11.4 11.4 7 12 0Z'

interface SparkleMetrics {
  baseSize: number
  viewportW: number
  viewportH: number
  targetScale: number
  targetX: number
  targetY: number
}

interface FrameInsets {
  top: number
  right: number
  bottom: number
  left: number
}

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

const FOCUS_HIGHLIGHTS = [
  {
    step: '01',
    title: 'Fabric & Inspection',
    text: 'Long-staple cotton jersey, pique, French terry, and fleece verified on 4-point inspection frames.',
  },
  {
    step: '02',
    title: 'Precision Production',
    text: 'Automated CAD pattern cutting, modular sewing lines, and ROQ/MHM multi-color screen printing.',
  },
  {
    step: '03',
    title: 'Export Readiness',
    text: 'Inline quality audits, AQL final inspection, custom trims, and export logistics from Tashkent.',
  },
]

const FOCUS_GARMENTS = [
  { title: 'T-Shirts', spec: 'Combed jersey · Crew & V-neck' },
  { title: 'Polo Shirts', spec: 'Lacoste pique · Ribbed collars' },
  { title: 'Sweatshirts', spec: 'Loopback cotton & fleece' },
  { title: 'Hoodies', spec: 'Heavyweight French terry' },
  { title: 'Joggers', spec: 'Reinforced seams & drawstring' },
  { title: 'Pyjamas', spec: 'Soft ring-spun knitwear sets' },
]

const FOCUS_METRICS = [
  { value: '5,000+ m²', label: 'Integrated production floor' },
  { value: '300+', label: 'Skilled sewing & QC operators' },
  { value: '4-point', label: 'Raw fabric inspection standard' },
  { value: 'AQL', label: 'Final export lot audit' },
]

export function HeroFocusSection({
  onNavigate,
  onScrollToTarget,
}: HeroFocusSectionProps) {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [inFocus, setInFocus] = useState(false)

  const runwayRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<HTMLDivElement>(null)
  const sparkleRef = useRef<SVGSVGElement>(null)
  const sparkleFillRef = useRef<SVGGElement>(null)
  const sparkleOutlineRef = useRef<SVGGElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const bottomBandRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const innerTrackRef = useRef<HTMLDivElement>(null)
  const progressBarWrapRef = useRef<HTMLDivElement>(null)
  const progressFillRef = useRef<HTMLDivElement>(null)

  const baseInsetsRef = useRef<FrameInsets>({
    top: 80,
    right: 32,
    bottom: 80,
    left: 640,
  })
  const sparkleMetricsRef = useRef<SparkleMetrics>({
    baseSize: 300,
    viewportW: 1440,
    viewportH: 900,
    targetScale: 2.1,
    targetX: 1110,
    targetY: 360,
  })
  const trackTravelRef = useRef<{ startY: number; endY: number }>({
    startY: 420,
    endY: -620,
  })
  const inFocusRef = useRef(false)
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
      const trackEl = innerTrackRef.current
      if (!stickyEl || !anchorEl) return
      const s = stickyEl.getBoundingClientRect()
      const a = anchorEl.getBoundingClientRect()
      baseInsetsRef.current = {
        top: Math.max(0, a.top - s.top),
        right: Math.max(0, s.right - a.right),
        bottom: Math.max(0, s.bottom - a.bottom),
        left: Math.max(0, a.left - s.left),
      }
      if (trackEl) {
        const vh = stickyEl.offsetHeight || window.innerHeight
        const trackH = trackEl.offsetHeight
        trackTravelRef.current = {
          startY: Math.round(vh * 0.62),
          endY: Math.round(Math.min(-220, vh * 0.72 - trackH)),
        }
      }
      if (sparkleRef.current) {
        const vw = stickyEl.offsetWidth || window.innerWidth
        const vh = stickyEl.offsetHeight || window.innerHeight
        const baseSize = sparkleRef.current.clientWidth || 300
        const isDesktop = vw >= 640
        sparkleMetricsRef.current = {
          baseSize,
          viewportW: vw,
          viewportH: vh,
          targetScale: isDesktop ? 2.1 : 1.65,
          targetX: isDesktop ? vw * 0.78 : vw * 0.68,
          targetY: isDesktop ? vh * 0.38 : vh * 0.44,
        }
      }
    }

    function applyProgress(progress: number) {
      const base = baseInsetsRef.current

      // Phase 1: Frame expands fast from Hero 4/3 slot -> 100vw x 100svh (0 -> 0.16)
      const expandT = smoothstep(0, 0.16, progress)
      // Phase 3: Graceful exit frame pull-in at end of runway (0.86 -> 1.0)
      const exitT = smoothstep(0.86, 1, progress)

      const topInset =
        lerp(base.top, 0, expandT) + lerp(0, 20, exitT)
      const rightInset =
        lerp(base.right, 0, expandT) + lerp(0, 28, exitT)
      const bottomInset =
        lerp(base.bottom, 0, expandT) + lerp(0, 20, exitT)
      const leftInset =
        lerp(base.left, 0, expandT) + lerp(0, 28, exitT)
      const radius = lerp(28, 0, expandT) + lerp(0, 28, exitT)

      if (frameRef.current) {
        frameRef.current.style.clipPath = `inset(${topInset.toFixed(1)}px ${rightInset.toFixed(1)}px ${bottomInset.toFixed(1)}px ${leftInset.toFixed(1)}px round ${radius.toFixed(1)}px)`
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

      if (sparkleRef.current) {
        const m = sparkleMetricsRef.current
        const moveT = smoothstep(0.01, 0.26, progress)
        const driftT = clamp((progress - 0.26) / (0.86 - 0.26), 0, 1)

        const startCx = 0
        const startCy = m.baseSize * 0.35
        const cx = lerp(startCx, m.targetX, moveT)
        const cy = lerp(startCy, m.targetY, moveT) + driftT * (m.viewportH * 0.14)

        const tx = cx - m.baseSize * 0.5
        const ty = cy - m.baseSize * 0.5
        const deg = lerp(-18, 16, moveT) + driftT * 20
        const scale =
          lerp(1, m.targetScale, moveT) * lerp(1, 0.85, exitT)

        sparkleRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg) scale(${scale.toFixed(3)})`
        sparkleRef.current.style.opacity = String(1 - exitT)

        const fillFade = 1 - smoothstep(0.02, 0.16, progress)
        const outlineIn = smoothstep(0.04, 0.22, progress)
        if (sparkleFillRef.current) {
          sparkleFillRef.current.style.opacity = String(fillFade)
        }
        if (sparkleOutlineRef.current) {
          const outlineOpacity =
            outlineIn * lerp(1, 0.25, smoothstep(0.2, 0.3, progress))
          sparkleOutlineRef.current.style.opacity = String(outlineOpacity)
        }
      }

      if (anchorRef.current) {
        const borderFade = 1 - smoothstep(0, 0.05, progress)
        anchorRef.current.style.opacity = String(borderFade)
      }

      // Phase 2: Prolonged full-screen scrim & scrolling inner chapters (0.16 -> 0.86)
      const scrimIn = smoothstep(0.06, 0.18, progress)
      const scrimOut = 1 - smoothstep(0.86, 0.98, progress)
      if (scrimRef.current) {
        scrimRef.current.style.opacity = String(scrimIn * scrimOut)
      }

      const contentIn = smoothstep(0.20, 0.30, progress)
      const contentOut = smoothstep(0.81, 0.9, progress)
      const contentAlpha = contentIn * (1 - contentOut)

      if (contentRef.current) {
        contentRef.current.style.opacity = String(contentAlpha)
        contentRef.current.style.pointerEvents =
          contentAlpha > 0.2 ? 'auto' : 'none'
      }

      const trackT = clamp((progress - 0.20) / (0.86 - 0.20), 0, 1)
      const { startY, endY } = trackTravelRef.current
      const trackY = lerp(startY, endY, trackT)
      if (innerTrackRef.current) {
        innerTrackRef.current.style.transform = `translate3d(0, ${trackY.toFixed(1)}px, 0)`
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
      if (innerTrackRef.current) {
        resizeObserver.observe(innerTrackRef.current)
      }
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
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-0 left-0 -z-10 h-auto aspect-square w-[clamp(160px,22vw,300px)] [transform:translate(-50%,-15%)_rotate(-18deg)]"
        >
          <path
            fill="#2F6BFF"
            style={{ fillOpacity: 'var(--star-fill-opacity)' }}
            d="M12 0C12.6 7 17 11.4 24 12C17 12.6 12.6 17 12 24C11.4 17 7 12.6 0 12C7 11.4 11.4 7 12 0Z"
          />
        </svg>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-[72px] pb-[88px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-14 items-center box-border">
          <div>
            <p className="m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
              Apparel manufacturer in Tashkent, Uzbekistan
            </p>
            <h1 className="m-0 mb-6 font-heading font-extrabold text-[clamp(36px,5vw,64px)] leading-[1.08] tracking-[-0.02em]">
              Your trusted apparel manufacturing partner
            </h1>
            <p className="m-0 mb-9 text-[18px] text-[var(--text-muted)] max-w-[520px]">
              Knitwear for international brands and retailers. From fabric to
              finished garment, with private label and OEM production.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(e) => handleRouteClick(e, '/contact')}
                className="tap-target bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium px-6 py-[14px] rounded-[12px]"
              >
                Request a quote
              </a>
              <a
                href="#process"
                className="tap-target border border-[var(--border-strong)] text-[var(--text)] font-medium px-6 py-[14px] rounded-[12px]"
              >
                See how we work
              </a>
            </div>
          </div>

          <div className="w-full aspect-[4/3] rounded-[28px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
            <img
              src="/images/hero-factory.jpg"
              alt="Rows of industrial Brother sewing machines at Mays Textile workshop"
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
      className="relative min-h-[560svh]"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col"
      >
        {/* Morphing Sparkle: top-left filled -> enlarged outline inside right side of frame */}
        <svg
          ref={sparkleRef}
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-0 left-0 z-[25] h-auto aspect-square w-[clamp(160px,22vw,300px)] origin-center [transform:translate(-50%,-15%)_rotate(-18deg)] will-change-[transform,opacity]"
        >
          <g ref={sparkleFillRef} className="will-change-[opacity]">
            <path
              fill="#2F6BFF"
              style={{ fillOpacity: 'var(--star-fill-opacity)' }}
              d={STAR_PATH}
            />
          </g>
          <g
            ref={sparkleOutlineRef}
            style={{ opacity: 0 }}
            className="will-change-[opacity]"
          >
            <path
              fill="none"
              stroke="#6B9BFF"
              strokeOpacity={0.55}
              strokeWidth={1.75}
              vectorEffect="non-scaling-stroke"
              d={STAR_PATH}
            />
          </g>
        </svg>

        {/* Initial Hero Stage (vertically balanced + bottom category strip on md+) */}
        <div className="pointer-events-none relative w-full md:h-[calc(100svh-96px)] flex flex-col">
          <div className="flex-1 flex items-center w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-4 pb-6 md:py-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6 lg:gap-14 items-center box-border">
            <div
              ref={heroTextRef}
              className="pointer-events-auto relative z-10 will-change-[transform,opacity]"
            >
              <p className="hero-enter m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
                Apparel manufacturer in Tashkent, Uzbekistan
              </p>
              <h1 className="hero-enter hero-delay-1 m-0 mb-6 font-heading font-extrabold text-[clamp(34px,5vw,64px)] leading-[1.08] tracking-[-0.02em]">
                Your trusted apparel manufacturing partner
              </h1>
              <p className="hero-enter hero-delay-2 m-0 mb-8 text-[17px] sm:text-[18px] text-[var(--text-muted)] max-w-[520px]">
                Knitwear for international brands and retailers. From fabric to
                finished garment, with private label and OEM production.
              </p>
              <div className="hero-enter hero-delay-3 flex flex-wrap gap-3">
                <a
                  href="/contact"
                  onClick={(e) => handleRouteClick(e, '/contact')}
                  className="anim-btn tap-target bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium px-6 py-[14px] rounded-[12px]"
                >
                  Request a quote
                </a>
                <a
                  href="#process"
                  className="anim-btn tap-target border border-[var(--border-strong)] text-[var(--text)] hover:border-[var(--accent)] font-medium px-6 py-[14px] rounded-[12px]"
                >
                  See how we work
                </a>
              </div>
            </div>

            {/* Anchor slot measuring exact starting rect for the expanding frame */}
            <div
              ref={anchorRef}
              aria-hidden="true"
              className="relative z-10 w-full aspect-[4/3] rounded-[28px] border border-[var(--border)] bg-[var(--surface)]"
            />
          </div>

          {/* Grounded bottom category strip filling desktop first-fold gap cleanly */}
          <div
            ref={bottomBandRef}
            className="hidden md:block relative z-10 border-y border-[var(--border)] bg-[var(--bg-band)] will-change-[transform,opacity]"
          >
            <div className="max-w-[1200px] mx-auto px-8 py-6 flex flex-wrap gap-x-7 gap-y-2 items-center justify-between box-border">
              <div className="flex flex-wrap gap-x-7 gap-y-2 items-center">
                <span className="text-[14px] text-[var(--text-muted)]">
                  What we make
                </span>
                {PRODUCTS.map((product) => (
                  <span
                    key={product}
                    className="font-heading font-semibold"
                  >
                    {product}
                  </span>
                ))}
              </div>
              <span className="text-[13px] text-[var(--text-muted)]">
                Scroll to explore ↓
              </span>
            </div>
          </div>
        </div>

        {/* Expanding Clipped Photo & Scrim Frame Layer (grows to 100vw x 100svh) */}
        <div
          ref={frameRef}
          className="absolute inset-0 z-20 pointer-events-none will-change-[clip-path]"
        >
          <img
            src="/images/hero-factory.jpg"
            alt="Rows of industrial Brother sewing machines at Mays Textile workshop"
            className="w-full h-full object-cover object-[50%_52%] sm:object-[60%_65%] select-none"
          />

          {/* Scrim for legible full-screen inner content */}
          <div
            ref={scrimRef}
            style={{
              opacity: 0,
              background:
                'linear-gradient(to top, rgba(10, 14, 23, 0.92) 0%, rgba(10, 14, 23, 0.68) 55%, rgba(10, 14, 23, 0.42) 100%)',
            }}
            className="absolute inset-0"
          />
        </div>

        {/* Full-screen Vertical Scrolling Chapters (above frame & morphing outline star) */}
        <div
          ref={contentRef}
          inert={!inFocus}
          style={{
            opacity: 0,
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 12%, black 85%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 12%, black 85%, transparent 100%)',
          }}
          className="absolute inset-0 z-30 overflow-hidden px-5 sm:px-10 lg:px-14 box-border will-change-[opacity]"
        >
          <div
            ref={innerTrackRef}
            className="max-w-[1200px] w-full mx-auto pt-20 pb-32 flex flex-col gap-28 sm:gap-36 will-change-[transform]"
          >
            {/* Chapter 1: Facility & Production Pillars */}
            <div>
              <p className="m-0 mb-3 text-[15px] sm:text-[17px] font-medium text-[#6B9BFF]">
                01 · Inside Mays Textile · Tashkent
              </p>
              <h2 className="m-0 mb-8 font-heading font-extrabold text-[clamp(30px,4.4vw,54px)] leading-[1.1] tracking-[-0.02em] text-white max-w-[820px]">
                Every meter checked before cutting, every garment audited before
                export
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {FOCUS_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-[20px] border border-white/15 bg-[#0A0E17]/78 backdrop-blur-md p-6 sm:p-7"
                  >
                    <p className="m-0 mb-2.5 font-heading font-semibold text-[15px] text-[#6B9BFF]">
                      {item.step}
                    </p>
                    <h3 className="m-0 mb-2 font-heading font-semibold text-[20px] sm:text-[22px] text-white">
                      {item.title}
                    </h3>
                    <p className="m-0 text-[15px] sm:text-[16px] text-[#D2D9E6] leading-[1.55]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chapter 2: Knitwear Lines */}
            <div>
              <p className="m-0 mb-3 text-[15px] sm:text-[17px] font-medium text-[#6B9BFF]">
                02 · Core Knitwear Lines
              </p>
              <h3 className="m-0 mb-8 font-heading font-extrabold text-[clamp(28px,3.8vw,46px)] leading-[1.12] tracking-[-0.02em] text-white max-w-[780px]">
                Six knitwear categories engineered for private label &amp; OEM
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {FOCUS_GARMENTS.map((garment) => (
                  <div
                    key={garment.title}
                    className="rounded-[18px] border border-white/15 bg-[#0A0E17]/78 backdrop-blur-md p-5 sm:p-6"
                  >
                    <h4 className="m-0 mb-1.5 font-heading font-semibold text-[19px] sm:text-[21px] text-white">
                      {garment.title}
                    </h4>
                    <p className="m-0 text-[15px] text-[#D2D9E6] leading-[1.45]">
                      {garment.spec}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chapter 3: Scale, Quality & Direct Action */}
            <div className="rounded-[24px] border border-white/15 bg-[#0A0E17]/82 backdrop-blur-md p-7 sm:p-11">
              <p className="m-0 mb-3 text-[15px] sm:text-[17px] font-medium text-[#6B9BFF]">
                03 · Scale &amp; Export Readiness
              </p>
              <h3 className="m-0 mb-8 font-heading font-extrabold text-[clamp(28px,3.8vw,44px)] leading-[1.12] tracking-[-0.02em] text-white max-w-[740px]">
                Built for international brands and reliable seasonal reorders
              </h3>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
                {FOCUS_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[16px] border border-white/12 bg-white/[0.04] p-5"
                  >
                    <p className="m-0 font-heading font-extrabold text-[clamp(28px,3.4vw,42px)] text-white leading-[1.1]">
                      {metric.value}
                    </p>
                    <p className="m-0 mt-2 text-[15px] text-[#D2D9E6] leading-[1.4]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="/contact"
                  onClick={(e) => handleRouteClick(e, '/contact')}
                  className="anim-btn tap-target bg-[#2F6BFF] hover:bg-[#1F4FD8] text-white font-medium text-[16px] px-7 py-4 rounded-[12px]"
                >
                  Request a quote
                </a>
                <a
                  href="/manufacturing"
                  onClick={(e) => handleRouteClick(e, '/manufacturing')}
                  className="anim-btn tap-target border border-white/25 text-white hover:border-[#6B9BFF] font-medium text-[16px] px-7 py-4 rounded-[12px]"
                >
                  Explore manufacturing
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Pinned Bottom Focus Progress Bar */}
        <div
          ref={progressBarWrapRef}
          inert={!inFocus}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 bottom-5 sm:bottom-7 z-30 px-5 sm:px-10 lg:px-14"
        >
          <div className="max-w-[1200px] mx-auto flex items-center gap-3 text-[13px] text-[#D2D9E6] rounded-full border border-white/12 bg-[#0A0E17]/78 backdrop-blur-md px-5 py-2.5 w-fit">
            <span>Focus view</span>
            <div className="h-[2px] w-[140px] sm:w-[200px] bg-white/20 overflow-hidden rounded-full">
              <div
                ref={progressFillRef}
                style={{ transform: 'scaleX(0)' }}
                className="h-full w-full origin-left bg-[#2F6BFF]"
              />
            </div>
            <span className="hidden sm:inline">Scroll to explore · Esc to exit</span>
          </div>
        </div>

        {/* Clean Escape Hatch from Focus Mode */}
        {inFocus && (
          <button
            type="button"
            onClick={handleExitFocus}
            className="anim-btn tap-target absolute top-5 right-5 z-40 cursor-pointer rounded-[12px] border border-white/25 bg-[#0A0E17]/80 backdrop-blur-md px-5 py-2.5 text-[15px] font-medium text-white hover:border-[#2F6BFF]"
          >
            Exit focus ↓
          </button>
        )}
      </div>
    </section>
  )
}
