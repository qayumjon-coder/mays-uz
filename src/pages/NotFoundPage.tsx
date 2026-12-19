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
      <section className="max-w-[1200px] mx-auto box-border px-5 sm:px-8 py-16 sm:py-[88px] text-center">
        <p
          aria-hidden="true"
          className="hero-enter m-0 font-heading font-extrabold text-[clamp(120px,22vw,280px)] leading-none tracking-[-0.05em] bg-gradient-to-br from-[#6B9BFF] to-[#2F6BFF] bg-clip-text text-transparent select-none"
        >
          404
        </p>

        <h1 className="hero-enter hero-delay-1 mt-2 mb-4 font-heading font-extrabold text-[clamp(30px,4vw,48px)] leading-[1.1] tracking-[-0.02em]">
          {copy.notFoundPage.title}
        </h1>

        <p className="hero-enter hero-delay-2 mx-auto mt-0 mb-8 text-[18px] text-[var(--text-muted)] max-w-[480px]">
          {copy.notFoundPage.subtitle}
        </p>

        <div className="hero-enter hero-delay-3 flex flex-wrap gap-3 justify-center mb-8">
          <a
            href="/"
            onClick={(e) => handleRouteClick(e, '/')}
            className="anim-btn tap-target bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium px-7 py-[14px] rounded-[12px] transition-colors"
          >
            {copy.notFoundPage.backHome}
          </a>
          <a
            href="/request-quote"
            onClick={(e) => handleRouteClick(e, '/request-quote')}
            className="anim-btn tap-target border border-[var(--border-strong)] hover:border-[var(--accent)] text-[var(--text)] font-medium px-7 py-[14px] rounded-[12px] transition-colors"
          >
            {copy.common.requestQuote}
          </a>
        </div>

        <div className="hero-enter hero-delay-3 flex flex-wrap gap-2 justify-center">
          {QUICK_ROUTES.map((route) => (
            <a
              key={route}
              href={route}
              onClick={(e) => handleRouteClick(e, route)}
              className="anim-btn tap-target border border-[var(--border-strong)] hover:border-[var(--accent)] rounded-[12px] px-4 py-[10px] text-[15px] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              {copy.nav[route]}
            </a>
          ))}
        </div>
      </section>
    </SparkleSection>
  )
}
