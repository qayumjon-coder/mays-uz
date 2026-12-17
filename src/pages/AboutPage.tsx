import { PictureSlot } from '../components/PictureSlot'
import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { ABOUT_VALUES } from '../data/siteContent'

export function AboutPage() {
  return (
    <>
      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-14 box-border">
          <p className="hero-enter m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
            About us
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-extrabold text-[clamp(34px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em]">
            Making apparel for brands that value reliability
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[18px] text-[var(--text-muted)] max-w-[640px]">
            Mays Textile is a knitwear manufacturer based in Tashkent,
            Uzbekistan, working with international brands and retailers. [YOUR
            COMPANY STORY: founding year, team, mission]
          </p>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-14 box-border">
          <PictureSlot
            label="Factory photo"
            src="/images/about-factory.jpg"
            alt="Textile finishing and steam machinery on the factory floor"
            aspectRatio="16 / 7"
            className="hero-enter hero-delay-2"
          />
        </section>
      </SparkleSection>

      <SparkleSection placement="top-right-filled">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-[72px] box-border">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
            {ABOUT_VALUES.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 70}>
                <div className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-8 box-border">
                  <h2 className="m-0 mb-[10px] font-heading font-semibold text-[20px]">
                    {item.title}
                  </h2>
                  <p className="m-0 text-[var(--text-muted)]">
                    {item.description}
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
