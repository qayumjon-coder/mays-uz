import type { MouseEvent } from 'react'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import type { PageRoute } from '../data/siteContent'

interface NotFoundPageProps {
  onNavigate: (route: PageRoute) => void
}

const QUICK_ROUTES: Array<Exclude<PageRoute, '/' | '/about' | '/request-quote' | '/404'>> = [
  '/products',
  '/manufacturing',
  '/quality',
  '/contact',
]

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const { copy } = useLocale()

  function handleRouteClick(
    event: MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) {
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
    onNavigate(route)
  }

  return (
    <SparkleSection placement="top-left-filled">
      <section className="max-w-[1360px] mx-auto box-border px-5 sm:px-10 py-20 sm:py-28 text-center">
        <p
          aria-hidden="true"
          className="hero-enter m-0 font-heading font-extrabold text-[clamp(6rem,4rem+14vw,14rem)] leading-none tracking-[-0.05em] text-[var(--text)] select-none"
        >
          404
        </p>

        <h1 className="hero-enter hero-delay-1 mt-4 mb-4 font-heading font-bold text-[clamp(1.75rem,1.25rem+1.8vw,2.75rem)] leading-[1.1] tracking-[-0.02em]">
          {copy.notFoundPage.title}
        </h1>

        <p className="hero-enter hero-delay-2 mx-auto mt-0 mb-10 text-[1.0625rem] text-[var(--text-muted)] max-w-[46ch]">
          {copy.notFoundPage.subtitle}
        </p>

        <div className="hero-enter hero-delay-3 flex flex-wrap gap-4 justify-center items-center mb-10">
          <a
            href="/"
            onClick={(e) => handleRouteClick(e, '/')}
            className="anim-btn btn-primary tap-target uppercase tracking-[0.08em]"
          >
            {copy.notFoundPage.backHome}
          </a>
          <a
            href="/request-quote"
            onClick={(e) => handleRouteClick(e, '/request-quote')}
            className="anim-btn btn-outline tap-target uppercase tracking-[0.08em]"
          >
            {copy.common.requestQuote}
          </a>
        </div>

        <div className="hero-enter hero-delay-3 flex flex-wrap gap-x-5 gap-y-2 justify-center items-center">
          {QUICK_ROUTES.map((route, idx) => (
            <span key={route} className="inline-flex items-center gap-5">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  /
                </span>
              )}
              <a
                href={route}
                onClick={(e) => handleRouteClick(e, route)}
                className="tap-target text-[0.875rem] uppercase tracking-[0.1em] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
              >
                {copy.nav[route]}
              </a>
            </span>
          ))}
        </div>
      </section>
    </SparkleSection>
  )
}
