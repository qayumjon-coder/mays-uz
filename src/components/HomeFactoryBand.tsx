import type { MouseEvent } from 'react'
import { useLocale } from '../context/useLocale'
import type { PageRoute } from '../data/siteContent'
import { TEXTILE_CONTENT } from '../data/textileContent'
import { Reveal } from './Reveal'

interface HomeFactoryBandProps {
  onNavigate: (route: PageRoute) => void
}

export function HomeFactoryBand({ onNavigate }: HomeFactoryBandProps) {
  const { locale } = useLocale()
  const band = TEXTILE_CONTENT[locale].factoryBand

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
    onNavigate('/about')
  }

  return (
    <section
      aria-labelledby="factory-band-heading"
      className="relative w-full min-h-[460px] sm:min-h-[560px] flex items-end overflow-hidden bg-[#11100F]"
    >
      <img
        src="/images/process-finishing.jpg"
        alt={band.imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute -inset-[2px] w-[calc(100%+4px)] h-[calc(100%+4px)] max-w-none object-cover object-center select-none"
      />

      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(100deg, rgba(15, 14, 13, 0.88) 0%, rgba(15, 14, 13, 0.56) 55%, rgba(15, 14, 13, 0.22) 100%)',
        }}
        className="pointer-events-none absolute -inset-[2px]"
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-10 py-16 sm:py-24 box-border">
        <Reveal>
          <p className="eyebrow-label m-0 mb-5 text-[#E0986E]">
            {band.eyebrow}
          </p>
          <h2
            id="factory-band-heading"
            className="m-0 mb-8 font-heading font-bold text-[clamp(1.85rem,1.2rem+2.5vw,3.25rem)] leading-[1.08] tracking-[-0.025em] text-[#FAF7F3] max-w-[720px]"
          >
            {band.quotePrefix}{' '}
            <span className="text-[#E0986E]">{band.quoteItalic}</span>{' '}
            {band.quoteSuffix}
          </h2>

          <a
            href="/about"
            onClick={handleClick}
            className="editorial-link tap-target text-[#FAF7F3]"
          >
            <span>{band.ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
