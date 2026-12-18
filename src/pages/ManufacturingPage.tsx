import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import { PROCESS_DETAILS, type PageRoute } from '../data/siteContent'

interface ManufacturingPageProps {
  initialStep?: number
  onNavigate?: (route: PageRoute) => void
}

export function ManufacturingPage({
  initialStep = 0,
  onNavigate,
}: ManufacturingPageProps) {
  const { copy } = useLocale()
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    Math.min(PROCESS_DETAILS.length - 1, Math.max(0, initialStep))
  )

  const totalSteps = PROCESS_DETAILS.length
  const activeDetail = PROCESS_DETAILS[activeIndex]
  const activeText = copy.processPage.steps[activeIndex]
  const stepCounterText = copy.processPage.stepOf
    .replace('{current}', String(activeIndex + 1))
    .replace('{total}', String(totalSteps))

  const isFirst = activeIndex === 0
  const isLast = activeIndex === totalSteps - 1

  return (
    <>
      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-12 box-border">
          <p className="hero-enter m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
            {copy.processPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-extrabold text-[clamp(34px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em] max-w-[820px]">
            {copy.processPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[18px] text-[var(--text-muted)] max-w-[640px]">
            {copy.processPage.subtitle}
          </p>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-[72px] box-border">
          {/* 6-segment Step Progress Bar */}
          <div aria-hidden="true" className="flex gap-2 mb-8">
            {PROCESS_DETAILS.map((stage, idx) => (
              <div
                key={stage.id}
                className={`flex-1 h-[4px] rounded-[2px] transition-colors duration-300 ${
                  idx <= activeIndex
                    ? 'bg-[var(--accent)]'
                    : 'bg-[var(--border)]'
                }`}
              />
            ))}
          </div>

          <Reveal>
            <div className="flex flex-wrap gap-6 items-start">
              {/* Step Selector Navigation */}
              <nav
                aria-label="Process steps"
                className="flex-[1_1_300px] flex flex-col gap-2 w-full"
              >
                {PROCESS_DETAILS.map((stage, idx) => {
                  const isActive = idx === activeIndex
                  const stageCopy = copy.processPage.steps[idx]
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`anim-btn tap-target w-full flex items-center gap-4 px-5 py-4 rounded-[12px] border text-left cursor-pointer transition-colors ${
                        isActive
                          ? 'border-[var(--accent)] bg-[var(--surface)] text-[var(--text)]'
                          : 'border-transparent hover:border-[var(--border)] bg-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      <span className="font-heading font-semibold text-[var(--accent-text)]">
                        {stage.number}
                      </span>
                      <span className="font-heading font-semibold text-[18px]">
                        {stageCopy.title}
                      </span>
                    </button>
                  )
                })}
              </nav>

              {/* Active Step Detail Card */}
              <div className="flex-[2_1_460px] w-full">
                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-2 box-border">
                  <div
                    data-picture-slot=""
                    className="w-full aspect-[16/9] bg-[var(--bg-band)] rounded-[12px] flex items-center justify-center text-[var(--text-muted)] text-[14px]"
                  >
                    {activeDetail.photoLabel}
                  </div>

                  <div className="px-5 pt-7 pb-5">
                    <p className="m-0 mb-2 text-[14px] text-[var(--accent-text)] font-medium">
                      {stepCounterText}
                    </p>
                    <h2 className="m-0 mb-3 font-heading font-extrabold text-[clamp(28px,3.4vw,36px)] leading-[1.15] tracking-[-0.02em]">
                      {activeText.title}
                    </h2>
                    <p className="m-0 mb-6 text-[var(--text-muted)] max-w-[560px]">
                      {activeText.description}
                    </p>

                    <p className="m-0 mb-2 font-heading font-semibold text-[14px]">
                      {copy.processPage.whatWeCheck}
                    </p>
                    {activeDetail.checkpoints.map((point) => (
                      <div
                        key={point}
                        className="py-[10px] border-t border-[var(--border)] text-[15px] text-[var(--text-muted)]"
                      >
                        {point}
                      </div>
                    ))}

                    <div className="flex flex-wrap gap-3 items-center justify-between mt-6">
                      <span className="text-[15px] text-[var(--text-muted)]">
                        {copy.processPage.typicalTimeLabel}{' '}
                        {activeDetail.typicalTime}
                      </span>

                      <span className="flex gap-2">
                        <button
                          type="button"
                          disabled={isFirst}
                          onClick={() =>
                            setActiveIndex((prev) => Math.max(0, prev - 1))
                          }
                          className={`anim-btn tap-target border border-[var(--border-strong)] text-[var(--text)] font-medium px-5 py-3 rounded-[12px] bg-transparent ${
                            isFirst
                              ? 'opacity-40 cursor-not-allowed'
                              : 'cursor-pointer hover:border-[var(--accent)]'
                          }`}
                        >
                          {copy.processPage.previous}
                        </button>

                        {!isLast ? (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveIndex((prev) =>
                                Math.min(totalSteps - 1, prev + 1)
                              )
                            }
                            className="anim-btn tap-target cursor-pointer bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium px-5 py-3 rounded-[12px]"
                          >
                            {copy.processPage.nextStep}
                          </button>
                        ) : (
                          <a
                            href="/contact"
                            onClick={(e) => {
                              if (!onNavigate) return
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
                              onNavigate('/contact')
                            }}
                            className="anim-btn tap-target bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium px-5 py-3 rounded-[12px]"
                          >
                            {copy.processPage.requestQuote}
                          </a>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </SparkleSection>
    </>
  )
}
