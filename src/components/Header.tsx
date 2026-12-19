import type { MouseEvent } from 'react'
import { useLocale } from '../context/useLocale'
import { NAV_PATHS, type Locale, type PageRoute } from '../data/siteContent'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  currentRoute: PageRoute
  onNavigate: (route: PageRoute) => void
}

const LOCALES: Locale[] = ['en', 'ru', 'uz']

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const { locale, setLocale, copy } = useLocale()

  function handleLinkClick(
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
    <div
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 72%, transparent)',
      }}
      className="sticky top-0 z-50 backdrop-blur-[14px] border-b border-[var(--border)]"
    >
      <header className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-3.5 sm:py-4 flex flex-wrap gap-3 sm:gap-4 items-center justify-between box-border">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-heading font-extrabold text-[18px] tracking-[0.14em] text-[var(--text)] hover:text-[var(--text)] transition-opacity hover:opacity-90"
        >
          MAYS TEXTILE
        </a>

        <nav
          aria-label="Primary"
          className="flex flex-wrap gap-x-5 sm:gap-x-7 gap-y-2 text-[15px]"
        >
          {NAV_PATHS.map((path) => {
            const isActive = currentRoute === path
            return (
              <a
                key={path}
                href={path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, path)}
                className={`tap-target transition-colors ${
                  isActive
                    ? 'text-[var(--text)] font-medium'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {copy.nav[path]}
              </a>
            )
          })}
        </nav>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label="Language"
            className="flex gap-[2px] border border-[var(--border-strong)] rounded-[12px] p-[3px]"
          >
            {LOCALES.map((code) => {
              const isCurrent = locale === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`cursor-pointer px-2.5 sm:px-[14px] py-[7px] sm:py-[8px] rounded-[9px] text-[13px] sm:text-[14px] leading-[1.4] transition-colors ${
                    isCurrent
                      ? 'bg-[var(--accent)] text-white font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)] bg-transparent'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              )
            })}
          </div>

          <ThemeToggle compact />

          <a
            href="/request-quote"
            onClick={(e) => handleLinkClick(e, '/request-quote')}
            className="anim-btn tap-target bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium text-[14px] sm:text-[15px] px-4 sm:px-5 py-2.5 sm:py-3 rounded-[12px]"
          >
            {copy.common.requestQuote}
          </a>
        </div>
      </header>
    </div>
  )
}
