import { useId } from 'react'
import { useLocale } from '../context/useLocale'
import { TEXTILE_CONTENT } from '../data/textileContent'
import { Reveal } from './Reveal'

export function HomeFaqSection() {
  const { locale } = useLocale()
  const section = TEXTILE_CONTENT[locale].faqSection
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className="max-w-[1320px] mx-auto px-5 sm:px-10 pt-24 pb-12 box-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-[104px]">
          <Reveal>
            <p className="eyebrow-label m-0 mb-4">{section.eyebrow}</p>
            <h2
              id={headingId}
              className="m-0 mb-4 font-heading font-bold text-[clamp(1.85rem,1.35rem+1.8vw,2.75rem)] leading-[1.1] tracking-[-0.025em]"
            >
              {section.title}
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="b2b-accordion">
            {section.items.map((item, idx) => (
              <details key={item.question} open={idx === 0}>
                <summary>{item.question}</summary>
                <p className="m-0 pb-6 pr-8 text-[0.975rem] text-[var(--text-muted)] leading-[1.7] max-w-[64ch]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
