import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { usePageTransition } from '../context/usePageTransition'
import { Reveal } from './Reveal'
import { SparkleSection } from './SparkleSection'

interface CtaBannerProps {
  title: string
  buttonLabel: string
  href?: string
  onAction: () => void
  sectionClassName?: string
}

const WIND_LINES = [
  { top: '17.5%', width: 190, thickness: 2.5, from: '90%', to: '-70%', dur: '740ms', delay: '0ms', opacity: 0.94 },
  { top: '24%', width: 135, thickness: 2, from: '82%', to: '-72%', dur: '700ms', delay: '95ms', opacity: 0.78 },
  { top: '31.5%', width: 220, thickness: 2, from: '88%', to: '-70%', dur: '760ms', delay: '40ms', opacity: 0.75 },
  { top: '46.5%', width: 245, thickness: 3, from: '80%', to: '-70%', dur: '720ms', delay: '20ms', opacity: 1 },
  { top: '60%', width: 200, thickness: 2.5, from: '88%', to: '-70%', dur: '750ms', delay: '75ms', opacity: 0.88 },
  { top: '73.5%', width: 170, thickness: 2.5, from: '82%', to: '-70%', dur: '710ms', delay: '120ms', opacity: 0.9 },
  { top: '86%', width: 210, thickness: 2, from: '92%', to: '-70%', dur: '770ms', delay: '55ms', opacity: 0.72 },
] as const

export function CtaBanner({
  title,
  buttonLabel,
  href = '/request-quote',
  onAction,
  sectionClassName = 'pt-0 pb-24',
}: CtaBannerProps) {
  const [launching, setLaunching] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const { triggerCardExpand } = usePageTransition()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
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
    if (launching) return

    const rect = cardRef.current?.getBoundingClientRect()
    const expandRect = rect
      ? {
          top: Math.max(0, Math.round(rect.top)),
          right: Math.max(0, Math.round(window.innerWidth - rect.right)),
          bottom: Math.max(0, Math.round(window.innerHeight - rect.bottom)),
          left: Math.max(0, Math.round(rect.left)),
        }
      : { top: 200, right: 120, bottom: 200, left: 120 }

    const animated = triggerCardExpand(expandRect, () => {
      setLaunching(false)
      onAction()
    })
    if (animated) {
      setLaunching(true)
    }
  }

  return (
    <SparkleSection placement="top-left-filled">
      <section
        className={`max-w-[1360px] mx-auto box-border px-5 sm:px-10 ${sectionClassName}`}
      >
        <Reveal>
          <div
            ref={cardRef}
            style={{
              background: 'var(--cta-banner-bg)',
              borderColor: 'var(--cta-banner-border)',
            }}
            className="relative overflow-hidden rounded-[2px] border px-7 sm:px-14 py-14 sm:py-20 flex flex-wrap items-center justify-between gap-10"
          >
            <span
              aria-hidden="true"
              className="cta-weave-overlay pointer-events-none absolute inset-0"
            />

            {WIND_LINES.map((line) => (
              <span
                key={line.top}
                aria-hidden="true"
                style={
                  {
                    top: line.top,
                    height: `${line.thickness}px`,
                    '--wind-from': line.from,
                    '--wind-to': line.to,
                    '--wind-dur': line.dur,
                    '--wind-delay': line.delay,
                    '--wind-opacity': String(line.opacity),
                  } as CSSProperties
                }
                className={`cta-wind-line pointer-events-none absolute inset-x-0 z-10 ${
                  launching ? 'cta-wind-line-active' : ''
                }`}
              >
                <span
                  style={{
                    width: `${line.width}px`,
                    background:
                      'linear-gradient(90deg, rgba(250, 247, 243, 0.96) 0%, rgba(224, 152, 110, 0.85) 72%, rgba(250, 247, 243, 0) 100%)',
                  }}
                  className="block h-full"
                />
              </span>
            ))}

            <h2
              style={{ color: 'var(--cta-banner-text)' }}
              className={`relative z-10 m-0 font-heading font-bold text-[clamp(1.85rem,1.25rem+2.5vw,3.35rem)] leading-[1.08] tracking-[-0.025em] max-w-[680px] ${
                launching ? 'cta-launch-text-left' : ''
              }`}
            >
              {title}
            </h2>

            <a
              href={href}
              onClick={handleClick}
              style={{ color: 'var(--cta-banner-text)' }}
              className="group relative z-10 tap-target inline-flex items-center gap-5 font-medium text-[0.9375rem] uppercase tracking-[0.1em]"
            >
              <span className={launching ? 'cta-launch-text-left' : ''}>
                {buttonLabel}
              </span>

              <span
                style={{
                  backgroundColor: 'var(--cta-circle-bg)',
                  color: 'var(--cta-circle-icon)',
                }}
                className={`flex items-center justify-center w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] rounded-full flex-none ring-1 ring-white/20 ring-offset-4 ring-offset-transparent transition-all duration-200 ${
                  launching
                    ? 'cta-launch-circle-right'
                    : 'group-hover:scale-105 group-hover:ring-[#E0986E] group-active:scale-95'
                }`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </div>
        </Reveal>
      </section>
    </SparkleSection>
  )
}
