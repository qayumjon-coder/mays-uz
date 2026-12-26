import type { MouseEvent } from 'react'
import { useLocale } from '../context/useLocale'
import type { PageRoute } from '../data/siteContent'
import { TEXTILE_CONTENT } from '../data/textileContent'
import { Reveal } from './Reveal'

interface HomeExportSectionProps {
  onNavigate: (route: PageRoute) => void
}

export function HomeExportSection({ onNavigate }: HomeExportSectionProps) {
  const { locale } = useLocale()
  const section = TEXTILE_CONTENT[locale].exportSection

  function handleCtaClick(event: MouseEvent<HTMLAnchorElement>) {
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
    onNavigate('/request-quote')
  }

  return (
    <section
      aria-labelledby="export-heading"
      className="contrast-band relative overflow-hidden py-24 sm:py-32"
    >
      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-10 box-border">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
            <div>
              <p className="eyebrow-label m-0 mb-4 text-[#E0986E]">
                {section.eyebrow}
              </p>
              <h2
                id="export-heading"
                className="m-0 font-heading font-bold text-[clamp(2rem,1.4rem+2.2vw,3.15rem)] leading-[1.08] tracking-[-0.025em] text-[#FAF7F3] max-w-[700px]"
              >
                {section.title}
              </h2>
            </div>

            <a
              href="/request-quote"
              onClick={handleCtaClick}
              className="editorial-link tap-target text-[#FAF7F3]"
            >
              <span>{section.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {section.pillars.map((pillar, idx) => (
            <Reveal key={pillar.code} delayMs={idx * 55}>
              <div className="border-t border-white/18 pt-6">
                <span className="inline-block text-[0.75rem] uppercase tracking-[0.14em] font-semibold text-[#E0986E] mb-4">
                  {pillar.code}
                </span>
                <h3 className="m-0 mb-2.5 font-heading font-semibold text-[1.25rem] leading-[1.25] text-[#FAF7F3]">
                  {pillar.title}
                </h3>
                <p className="m-0 text-[0.9375rem] text-[#A59F95] leading-[1.65]">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
