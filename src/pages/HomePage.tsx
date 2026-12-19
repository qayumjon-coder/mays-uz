import { CtaBanner } from '../components/CtaBanner'
import { HeroFocusSection } from '../components/HeroFocusSection'
import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import { METRICS, PRODUCT_CATALOG, type PageRoute } from '../data/siteContent'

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
  const { copy } = useLocale()

  return (
    <>
      <HeroFocusSection
        onNavigate={onNavigate}
        onScrollToTarget={onScrollToTarget}
      />

      <section
        id="what-we-make"
        className="border-y border-[var(--border)] bg-[var(--bg-band)]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-7 flex flex-wrap gap-x-7 gap-y-3 items-center box-border">
          <span className="text-[14px] text-[var(--text-muted)]">
            {copy.hero.whatWeMake}
          </span>
          {copy.home.products.map((product, idx) => {
            const productId = PRODUCT_CATALOG[idx]?.id ?? 'hoodies'
            return (
              <a
                key={product}
                href={`/products/${productId}`}
                onClick={(e) => {
                  if (
                    e.metaKey ||
                    e.ctrlKey ||
                    e.shiftKey ||
                    e.altKey ||
                    e.button !== 0
                  ) {
                    return
                  }
                  e.preventDefault()
                  if (onOpenProduct) {
                    onOpenProduct(productId)
                  } else {
                    onNavigate('/products')
                  }
                }}
                className="font-heading font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
              >
                {product}
              </a>
            )
          })}
        </div>
      </section>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-24 pb-10 box-border">
          <Reveal>
            <p className="m-0 mb-3 text-[14px] text-[var(--accent-text)] font-medium">
              {copy.home.servicesEyebrow}
            </p>
            <h2 className="m-0 mb-10 font-heading font-extrabold text-[32px] sm:text-[40px] tracking-[-0.02em]">
              {copy.home.servicesTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
            {copy.home.services.map((service, idx) => (
              <Reveal key={service.number} delayMs={idx * 70}>
                <div className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-8 box-border">
                  <p className="m-0 mb-10 font-heading font-semibold text-[var(--accent-text)]">
                    {service.number}
                  </p>
                  <h3 className="m-0 mb-3 font-heading font-semibold text-[22px]">
                    {service.title}
                  </h3>
                  <p className="m-0 text-[var(--text-muted)]">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="top-right-filled">
        <section
          id="process"
          className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-[72px] pb-10 box-border"
        >
          <Reveal>
            <p className="m-0 mb-3 text-[14px] text-[var(--accent-text)] font-medium">
              {copy.home.processEyebrow}
            </p>
            <h2 className="m-0 mb-10 font-heading font-extrabold text-[32px] sm:text-[40px] tracking-[-0.02em]">
              {copy.home.processTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4">
            {copy.home.processSteps.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 55}>
                <a
                  href="/manufacturing"
                  onClick={(e) => {
                    if (
                      e.metaKey ||
                      e.ctrlKey ||
                      e.shiftKey ||
                      e.altKey ||
                      e.button !== 0
                    ) {
                      return
                    }
                    e.preventDefault()
                    if (onSelectProcessStep) {
                      onSelectProcessStep(idx)
                    } else {
                      onNavigate('/manufacturing')
                    }
                  }}
                  className="anim-step block border-t-2 border-[var(--accent)] pt-4 text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
                >
                  <p className="m-0 mb-1 text-[14px] text-[var(--text-muted)]">
                    {item.step}
                  </p>
                  <p className="m-0 font-heading font-semibold text-[18px]">
                    {item.title}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-left-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-[72px] pb-10 box-border">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-4">
            {METRICS.map((metric, idx) => (
              <Reveal key={metric.label} delayMs={idx * 65}>
                <div className="anim-card bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-7">
                  <p className="m-0 font-heading font-extrabold text-[40px]">
                    {metric.value}
                  </p>
                  <p className="m-0 mt-1 text-[var(--text-muted)]">
                    {copy.home.metricsLabels[idx]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>

      <CtaBanner
        title={copy.home.ctaTitle}
        buttonLabel={copy.common.requestQuote}
        href="/request-quote"
        onAction={() => onNavigate('/request-quote')}
        sectionClassName="pt-[72px] pb-24"
      />
    </>
  )
}
