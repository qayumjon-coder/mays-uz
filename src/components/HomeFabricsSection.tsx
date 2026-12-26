import { useState, type MouseEvent } from 'react'
import { useLocale } from '../context/useLocale'
import type { PageRoute } from '../data/siteContent'
import { TEXTILE_CONTENT } from '../data/textileContent'
import { Reveal } from './Reveal'

interface HomeFabricsSectionProps {
  onNavigate: (route: PageRoute) => void
}

export function HomeFabricsSection({ onNavigate }: HomeFabricsSectionProps) {
  const { locale } = useLocale()
  const section = TEXTILE_CONTENT[locale].fabricsSection
  const [activeId, setActiveId] = useState(section.items[0].id)

  const activeFabric =
    section.items.find((item) => item.id === activeId) ?? section.items[0]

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
      aria-labelledby="fabrics-heading"
      className="border-t border-[var(--border)] py-24 sm:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 box-border">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow-label m-0 mb-4">{section.eyebrow}</p>
              <h2
                id="fabrics-heading"
                className="m-0 font-heading font-bold text-[clamp(2rem,1.4rem+2.2vw,3.15rem)] leading-[1.08] tracking-[-0.025em] max-w-[640px]"
              >
                {section.title}
              </h2>
            </div>

            <a
              href="/request-quote"
              onClick={handleCtaClick}
              className="editorial-link tap-target text-[var(--text)]"
            >
              <span>{section.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        {/* Simple Fabric Name Tabs (no repeated GSM clutter) */}
        <div
          role="tablist"
          aria-label={section.eyebrow}
          className="flex flex-wrap gap-x-8 gap-y-2 border-b border-[var(--border)] mb-12"
        >
          {section.items.map((item) => {
            const isSelected = item.id === activeFabric.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`tap-target cursor-pointer bg-transparent border-0 border-b-2 pb-3.5 pt-1 text-[0.9375rem] transition-colors -mb-[1px] ${
                  isSelected
                    ? 'border-[var(--warm)] text-[var(--text)] font-semibold'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {item.name}
              </button>
            )
          })}
        </div>

        {/* Clean Unobstructed Photo + Calm Open Specification Column */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
        >
          <div className="lg:col-span-6 aspect-[4/3] bg-[var(--bg-band)] overflow-hidden">
            <img
              key={activeFabric.id}
              src={activeFabric.image}
              alt={activeFabric.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-6 max-w-[520px]">
            <p className="m-0 mb-3 text-[0.8125rem] uppercase tracking-[0.12em] font-semibold text-[var(--accent-text)] tabular-nums">
              {activeFabric.gsm}
            </p>
            <h3 className="m-0 mb-4 font-heading font-bold text-[1.75rem] sm:text-[2.125rem] leading-[1.12] tracking-[-0.02em] text-[var(--text)]">
              {activeFabric.name}
            </h3>
            <p className="m-0 mb-8 text-[1rem] text-[var(--text-muted)] leading-[1.65]">
              {activeFabric.description}
            </p>

            <dl className="m-0 border-t border-[var(--border)] divide-y divide-[var(--border)]">
              <div className="py-3.5 flex justify-between gap-6 text-[0.9375rem]">
                <dt className="text-[var(--text-muted)] shrink-0">
                  {section.compositionLabel}
                </dt>
                <dd className="m-0 text-right font-medium text-[var(--text)]">
                  {activeFabric.composition}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-6 text-[0.9375rem]">
                <dt className="text-[var(--text-muted)] shrink-0">
                  {section.finishLabel}
                </dt>
                <dd className="m-0 text-right font-medium text-[var(--text)]">
                  {activeFabric.finish}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-6 text-[0.9375rem]">
                <dt className="text-[var(--text-muted)] shrink-0">
                  {section.moqLabel}
                </dt>
                <dd className="m-0 text-right font-medium text-[var(--text)]">
                  {activeFabric.moq}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
