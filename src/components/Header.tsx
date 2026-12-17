import type { MouseEvent } from 'react'
import { NAV_ITEMS, type PageRoute } from '../data/siteContent'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  currentRoute: PageRoute
  onNavigate: (route: PageRoute) => void
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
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
    <header className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-6 flex flex-wrap gap-4 items-center justify-between box-border">
      <a
        href="/"
        onClick={(e) => handleLinkClick(e, '/')}
        className="font-heading font-extrabold text-[18px] tracking-[0.14em] text-[var(--text)] hover:text-[var(--text)] transition-opacity hover:opacity-90"
      >
        MAYS TEXTILE
      </a>

      <nav
        aria-label="Primary"
        className="flex flex-wrap gap-x-7 gap-y-2 text-[15px]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentRoute === item.path
          return (
            <a
              key={item.path}
              href={item.path}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.path)}
              className={`tap-target transition-colors ${
                isActive
                  ? 'text-[var(--text)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {item.label}
            </a>
          )
        })}
      </nav>

      <div className="flex items-center gap-2.5">
        <ThemeToggle compact />
        <a
          href="/contact"
          onClick={(e) => handleLinkClick(e, '/contact')}
          className="anim-btn tap-target bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium text-[15px] px-5 py-3 rounded-[12px]"
        >
          Request a quote
        </a>
      </div>
    </header>
  )
}
