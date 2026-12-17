import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { CERTIFICATIONS, QUALITY_STAGES } from '../data/siteContent'

export function QualityPage() {
  return (
    <>
      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-14 box-border">
          <p className="hero-enter m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
            Quality and certifications
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-extrabold text-[clamp(34px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em]">
            Quality is checked at every stage
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[18px] text-[var(--text-muted)] max-w-[640px]">
            We inspect fabric, cutting, sewing, and finished garments against
            your specifications. [YOUR QC PROCESS: AQL level, testing methods]
          </p>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-[72px] box-border">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
            {QUALITY_STAGES.map((stage, idx) => (
              <Reveal key={stage.title} delayMs={idx * 70}>
                <div className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-8 box-border">
                  <h2 className="m-0 mb-[10px] font-heading font-semibold text-[20px]">
                    {stage.title}
                  </h2>
                  <p className="m-0 text-[var(--text-muted)]">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="top-right-filled">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-6 box-border">
          <Reveal>
            <h2 className="m-0 mb-6 font-heading font-extrabold text-[32px] tracking-[-0.02em]">
              Certifications
            </h2>
          </Reveal>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-left-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-[72px] box-border">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4">
            {CERTIFICATIONS.map((cert, index) => (
              <Reveal key={`${cert.name}-${index}`} delayMs={index * 70}>
                <div className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-8 box-border">
                  <h3 className="m-0 mb-[10px] font-heading font-semibold text-[20px]">
                    {cert.name}
                  </h3>
                  <p className="m-0 text-[var(--text-muted)]">{cert.issuer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>
    </>
  )
}
