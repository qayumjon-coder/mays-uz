import type { MouseEvent } from 'react'
import { CountUpValue } from '../components/CountUpValue'
import { CtaBanner } from '../components/CtaBanner'
import { Reveal } from '../components/Reveal'
import { useLocale } from '../context/useLocale'
import { METRICS, type PageRoute } from '../data/siteContent'
import { TEXTILE_CONTENT } from '../data/textileContent'

interface AboutPageProps {
  onNavigate?: (route: PageRoute) => void
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { locale, copy } = useLocale()
  const extra = TEXTILE_CONTENT[locale].aboutPageExtra

  function handleRouteClick(
    event: MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      !onNavigate
    ) {
      return
    }
    event.preventDefault()
    onNavigate(route)
  }

  return (
    <>
      <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pt-16 sm:pt-20 pb-12 box-border">
        <div className="mb-12">
          <p className="hero-enter eyebrow-label m-0 mb-4">
            {copy.aboutPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-bold text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.04] tracking-[-0.03em] max-w-[780px]">
            {copy.aboutPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[1.0625rem] sm:text-[1.125rem] text-[var(--text-muted)] max-w-[58ch] leading-[1.65]">
            {copy.aboutPage.subtitle}
          </p>
        </div>

        <figure className="hero-enter hero-delay-2 m-0">
          <div className="w-full aspect-[16/9] sm:aspect-[21/9] bg-[var(--bg-band)] overflow-hidden">
            <img
              src="/images/about-factory.jpg"
              alt={copy.aboutPage.photoAlt}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-[var(--text-muted)]">
            {extra.photoCaption}
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-[var(--border)] mb-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-10 py-14 box-border">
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

      <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pb-24 sm:pb-32 box-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[104px]">
            <Reveal>
              <p className="eyebrow-label m-0 mb-4">{extra.storyEyebrow}</p>
              <h2 className="m-0 mb-6 font-heading font-bold text-[clamp(1.85rem,1.35rem+1.8vw,2.75rem)] leading-[1.1] tracking-[-0.025em]">
                {extra.storyTitle}
              </h2>
              <div className="flex flex-col gap-5 text-[1rem] text-[var(--text-muted)] leading-[1.7]">
                {extra.storyParagraphs.map((paragraph) => (
                  <p key={paragraph} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-10">
            <Reveal delayMs={60}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="aspect-[4/3] bg-[var(--bg-band)] overflow-hidden">
                  <img
                    src="/images/process-sewing.jpg"
                    alt={copy.processPage.steps[2]?.title ?? 'Sewing line'}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="aspect-[4/3] bg-[var(--bg-band)] overflow-hidden">
                  <img
                    src="/images/process-quality.jpg"
                    alt={copy.processPage.steps[4]?.title ?? 'Quality control'}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="border-t border-[var(--border)] pt-8">
                <p className="eyebrow-label m-0 mb-6">{extra.chainTitle}</p>
                <div className="border-t border-[var(--border)]">
                  {extra.chainSteps.map((step) => (
                    <div
                      key={step.code}
                      className="py-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
                    >
                      <span className="font-heading font-semibold text-[0.875rem] text-[var(--accent-text)] tabular-nums sm:w-10 flex-none">
                        {step.code}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h3 className="m-0 mb-1 font-heading font-semibold text-[1.125rem] text-[var(--text)]">
                          {step.title}
                        </h3>
                        <p className="m-0 text-[0.9375rem] text-[var(--text-muted)] leading-[1.6]">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="contrast-band relative overflow-hidden py-24 sm:py-32">
        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-10 box-border">
          <Reveal>
            <p className="eyebrow-label m-0 mb-4 text-[#E0986E]">
              {extra.facilityEyebrow}
            </p>
            <h2 className="m-0 mb-14 font-heading font-bold text-[clamp(2rem,1.4rem+2.2vw,3.15rem)] leading-[1.08] tracking-[-0.025em] text-[#FAF7F3] max-w-[700px]">
              {extra.facilityTitle}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {extra.departments.map((dept, idx) => (
              <Reveal key={dept.number} delayMs={idx * 55}>
                <div className="border-t border-white/18 pt-6">
                  <span className="block font-heading font-semibold text-[0.875rem] text-[#E0986E] tabular-nums mb-4">
                    {dept.number}
                  </span>
                  <h3 className="m-0 mb-2.5 font-heading font-semibold text-[1.25rem] leading-[1.25] text-[#FAF7F3]">
                    {dept.title}
                  </h3>
                  <p className="m-0 text-[0.9375rem] text-[#A59F95] leading-[1.6]">
                    {dept.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-10 py-24 sm:py-32 box-border">
        <Reveal>
          <p className="eyebrow-label m-0 mb-4">{extra.valuesEyebrow}</p>
          <h2 className="m-0 mb-12 font-heading font-bold text-[clamp(2rem,1.4rem+2vw,2.95rem)] leading-[1.08] tracking-[-0.025em] max-w-[580px]">
            {extra.valuesTitle}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {copy.aboutPage.values.map((item, idx) => (
            <div
              key={item.title}
              className="border-t border-[var(--border)] pt-6 flex flex-col gap-3"
            >
              <span className="font-heading font-semibold text-[0.875rem] text-[var(--accent-text)] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="m-0 font-heading font-semibold text-[1.3125rem] text-[var(--text)]">
                {item.title}
              </h3>
              <p className="m-0 text-[0.975rem] text-[var(--text-muted)] leading-[1.65]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pb-16 box-border">
        <Reveal>
          <div className="border-t border-[var(--border)] pt-12 flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-[600px]">
              <p className="eyebrow-label m-0 mb-3">{extra.visitEyebrow}</p>
              <h2 className="m-0 mb-3 font-heading font-bold text-[1.625rem] sm:text-[2rem] leading-[1.15] tracking-[-0.02em]">
                {extra.visitTitle}
              </h2>
              <p className="m-0 text-[1rem] text-[var(--text-muted)] leading-[1.65]">
                {extra.visitDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="/contact"
                onClick={(e) => handleRouteClick(e, '/contact')}
                className="anim-btn btn-primary tap-target"
              >
                {extra.visitPrimaryCta}
              </a>
              <a
                href="/manufacturing"
                onClick={(e) => handleRouteClick(e, '/manufacturing')}
                className="editorial-link tap-target text-[var(--text)]"
              >
                <span>{extra.visitSecondaryCta}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBanner
        title={extra.ctaTitle}
        buttonLabel={copy.common.requestQuote}
        href="/request-quote"
        onAction={() => onNavigate?.('/request-quote')}
        sectionClassName="pt-2 pb-24"
      />
    </>
  )
}
