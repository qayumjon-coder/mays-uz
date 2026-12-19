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

const STAR_PATH =
  'M12 0C12.6 7 17 11.4 24 12C17 12.6 12.6 17 12 24C11.4 17 7 12.6 0 12C7 11.4 11.4 7 12 0Z'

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

    const animated = triggerCardExpand(expandRect, onAction)
    if (animated) {
      setLaunching(true)
    }
  }

  return (
    <SparkleSection placement="top-left-filled">
      <section
        className={`max-w-[1200px] mx-auto box-border px-5 sm:px-8 ${sectionClassName}`}
      >
        <Reveal>
          <div
            ref={cardRef}
            style={{ background: 'var(--cta-banner-bg)' }}
            className="relative overflow-hidden rounded-[28px] px-6 sm:px-12 py-12 sm:py-16 flex flex-wrap items-center justify-between gap-8"
          >
            <span
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(147, 197, 253, 0.05) 28%, rgba(255, 255, 255, 0.16) 50%, rgba(147, 197, 253, 0.05) 72%, transparent 100%)',
                mixBlendMode: 'screen',
              }}
              className="cta-sheen-layer pointer-events-none absolute inset-y-0 left-0 w-[42%]"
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
                      'linear-gradient(90deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.92) 72%, rgba(224, 242, 254, 0) 100%)',
                  }}
                  className="block h-full rounded-full"
                />
              </span>
            ))}

            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-[100px] sm:right-[160px] top-0 w-[160px] sm:w-[200px] h-auto aspect-square -translate-y-[35%] rotate-[20deg] transition-opacity duration-500 ${
                launching ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-full h-full"
              >
                <path
                  fill="var(--cta-star-fill)"
                  style={{ fillOpacity: 'var(--cta-star-fill-opacity)' }}
                  d={STAR_PATH}
                />
              </svg>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                style={{
                  filter:
                    'drop-shadow(0 0 18px rgba(255, 255, 255, 1)) drop-shadow(0 0 42px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 72px rgba(191, 219, 254, 0.85))',
                }}
                className="cta-star-ignite-right absolute inset-0 w-full h-full overflow-visible"
              >
                <path fill="#FFFFFF" fillOpacity={0.95} d={STAR_PATH} />
              </svg>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                style={{
                  filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.95))',
                }}
                className="cta-star-light-trace absolute inset-0 w-full h-full overflow-visible"
              >
                <path
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity={0.98}
                  vectorEffect="non-scaling-stroke"
                  d={STAR_PATH}
                />
              </svg>
            </span>

            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 bottom-0 w-[150px] sm:w-[180px] h-auto aspect-square -translate-x-[45%] translate-y-[40%] -rotate-[12deg] transition-opacity duration-500 ${
                launching ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-full h-full"
              >
                <path
                  fill="none"
                  stroke="var(--cta-star-stroke)"
                  style={{ strokeOpacity: 'var(--cta-star-stroke-opacity)' }}
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                  d={STAR_PATH}
                />
              </svg>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                style={{
                  filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.9))',
                }}
                className="cta-star-ignite-left absolute inset-0 w-full h-full overflow-visible"
              >
                <path
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity={0.95}
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                  d={STAR_PATH}
                />
              </svg>
            </span>

            <h2
              style={{ color: 'var(--cta-banner-text)' }}
              className={`relative z-10 m-0 font-heading font-extrabold text-[clamp(30px,4.4vw,56px)] leading-[1.08] tracking-[-0.03em] max-w-[620px] ${
                launching ? 'cta-launch-text-left' : ''
              }`}
            >
              {title}
            </h2>

            <a
              href={href}
              onClick={handleClick}
              style={{ color: 'var(--cta-banner-text)' }}
              className="group relative z-10 tap-target inline-flex items-center gap-4 font-medium text-[17px]"
            >
              <span className={launching ? 'cta-launch-text-left' : ''}>
                {buttonLabel}
              </span>

              <span
                style={{
                  backgroundColor: 'var(--cta-circle-bg)',
                  color: 'var(--cta-circle-icon)',
                }}
                className={`flex items-center justify-center w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] rounded-full flex-none transition-transform duration-200 ${
                  launching
                    ? 'cta-launch-circle-right'
                    : 'group-hover:scale-105 group-active:scale-95'
                }`}
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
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
