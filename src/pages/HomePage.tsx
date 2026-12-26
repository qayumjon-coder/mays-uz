import type { MouseEvent } from 'react'
import { CountUpValue } from '../components/CountUpValue'
import { CtaBanner } from '../components/CtaBanner'
import { HeroFocusSection } from '../components/HeroFocusSection'
import { HomeExportSection } from '../components/HomeExportSection'
import { HomeFabricsSection } from '../components/HomeFabricsSection'
import { HomeFactoryBand } from '../components/HomeFactoryBand'
import { HomeFaqSection } from '../components/HomeFaqSection'
import { HomeProcessTimeline } from '../components/HomeProcessTimeline'
import { HomeProductsShowcase } from '../components/HomeProductsShowcase'
import { Reveal } from '../components/Reveal'
import { useLocale } from '../context/useLocale'
import { METRICS, type PageRoute } from '../data/siteContent'
import { TEXTILE_CONTENT } from '../data/textileContent'

interface HomePageProps {
  onNavigate: (route: PageRoute) => void
  onOpenProduct?: (productId: string) => void
  onScrollToTarget?: (selector: string) => void
  onSelectProcessStep?: (stepIndex: number) => void
}

export function HomePage({
  onNavigate,
  onOpenProduct,
  onScrollToTarget,
  onSelectProcessStep,
}: HomePageProps) {
  const { locale, copy } = useLocale()
  const textileCopy = TEXTILE_CONTENT[locale]

  function handleQuoteClick(event: MouseEvent<HTMLAnchorElement>) {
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
    <>
      <HeroFocusSection
        onNavigate={onNavigate}
        onScrollToTarget={onScrollToTarget}
      />

      {/* Quiet B2B Standards Strip */}
      <section
        id="what-we-make"
        aria-label="Production standards"
        className="border-y border-[var(--border)] bg-[var(--bg-band)]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 py-5 flex flex-wrap gap-x-8 gap-y-2.5 items-center justify-between box-border">
          {textileCopy.trustBar.map((item) => (
            <span
              key={item}
              className="text-[0.875rem] text-[var(--text-muted)]"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Albini-style Calm 2-Column Editorial Services */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-10 py-24 sm:py-32 box-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[104px]">
            <Reveal>
              <p className="eyebrow-label m-0 mb-4">
                {copy.home.servicesEyebrow}
              </p>
              <h2 className="m-0 mb-8 font-heading font-bold text-[clamp(2rem,1.4rem+2.2vw,3.15rem)] leading-[1.08] tracking-[-0.025em]">
                {copy.home.servicesTitle}
              </h2>
              <a
                href="/request-quote"
                onClick={handleQuoteClick}
                className="editorial-link tap-target text-[var(--text)]"
              >
                <span>{textileCopy.servicesCta}</span>
                <span aria-hidden="true">→</span>
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7 border-t border-[var(--border)]">
            {copy.home.services.map((service, idx) => (
              <Reveal key={service.number} delayMs={idx * 65}>
                <div className="py-8 sm:py-9 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-10">
                  <span className="font-heading font-semibold text-[0.875rem] text-[var(--accent-text)] tabular-nums sm:w-10 flex-none">
                    {service.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="m-0 mb-2 font-heading font-semibold text-[1.375rem] sm:text-[1.5rem] leading-[1.2] tracking-[-0.015em] text-[var(--text)]">
                      {service.title}
                    </h3>
                    <p className="m-0 text-[0.975rem] text-[var(--text-muted)] leading-[1.65] max-w-[54ch]">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HomeFactoryBand onNavigate={onNavigate} />

      <HomeProductsShowcase
        onNavigate={onNavigate}
        onOpenProduct={onOpenProduct}
      />

      <HomeFabricsSection onNavigate={onNavigate} />

      <HomeExportSection onNavigate={onNavigate} />

      <HomeProcessTimeline
        onNavigate={onNavigate}
        onSelectProcessStep={onSelectProcessStep}
      />

      {/* Quiet Edge-to-Edge Metrics Strip */}
      <section className="border-y border-[var(--border)]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 py-14 sm:py-16 box-border">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
              {METRICS.map((metric, idx) => (
                <div key={metric.label}>
                  <p className="m-0 font-heading font-bold text-[clamp(2.25rem,1.6rem+2vw,3.35rem)] leading-[1.02] tracking-[-0.03em] text-[var(--text)] tabular-nums">
                    <CountUpValue value={metric.value} />
                  </p>
                  <p className="m-0 mt-3 text-[0.875rem] text-[var(--text-muted)] leading-[1.45]">
                    {copy.home.metricsLabels[idx]}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <HomeFaqSection />

      <CtaBanner
        title={copy.home.ctaTitle}
        buttonLabel={copy.common.requestQuote}
        href="/request-quote"
        onAction={() => onNavigate('/request-quote')}
        sectionClassName="pt-14 pb-24"
      />
    </>
  )
}
