import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import { CERTIFICATIONS } from '../data/siteContent'

export function QualityPage() {
  const { copy } = useLocale()

  return (
    <>
      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pt-16 sm:pt-20 pb-14 box-border">
          <p className="hero-enter eyebrow-label m-0 mb-4">
            {copy.qualityPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-bold text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.04] tracking-[-0.03em] max-w-[820px]">
            {copy.qualityPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[1.0625rem] sm:text-[1.125rem] text-[var(--text-muted)] max-w-[58ch]">
            {copy.qualityPage.subtitle}
          </p>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pb-24 box-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {copy.qualityPage.stages.map((stage, idx) => (
              <Reveal key={stage.title} delayMs={idx * 70}>
                <div className="border-t border-[var(--border)] pt-6">
                  <span className="block font-heading font-semibold text-[0.875rem] text-[var(--accent-text)] tabular-nums mb-4">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="m-0 mb-2.5 font-heading font-semibold text-[1.25rem]">
                    {stage.title}
                  </h2>
                  <p className="m-0 text-[0.9375rem] text-[var(--text-muted)] leading-[1.65]">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="top-right-filled">
        <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pb-8 box-border">
          <Reveal>
            <h2 className="m-0 font-heading font-bold text-[clamp(1.75rem,1.25rem+1.8vw,2.65rem)] tracking-[-0.025em]">
              {copy.qualityPage.certificationsTitle}
            </h2>
          </Reveal>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-left-outline">
        <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pb-24 box-border">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {CERTIFICATIONS.map((cert, index) => (
              <Reveal key={`${cert.name}-${index}`} delayMs={index * 70}>
                <div className="border-t border-[var(--border)] pt-6">
                  <h3 className="m-0 mb-2 font-heading font-semibold text-[1.25rem]">
                    {cert.name}
                  </h3>
                  <p className="m-0 text-[0.9375rem] text-[var(--text-muted)] leading-[1.6]">
                    {cert.issuer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>
    </>
  )
}
