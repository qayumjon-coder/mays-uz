import type { MouseEvent } from 'react'
import { useLocale } from '../context/useLocale'
import {
  CONTACT_INFO,
  NAV_PATHS,
  SOCIAL_LINKS,
  type PageRoute,
} from '../data/siteContent'
import { MaysLogo } from './MaysLogo'
import { ThemeToggle } from './ThemeToggle'

interface FooterProps {
  onNavigate: (route: PageRoute) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const { copy } = useLocale()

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
    <footer className="mt-auto bg-[var(--bg-band)] border-t border-[var(--border)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-7 box-border">
        <div className="flex flex-wrap gap-10 pb-8 border-b border-[var(--border)]">
          <div className="flex-[2_1_280px]">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-block mb-3 text-[var(--text)] hover:text-[var(--text)] transition-opacity hover:opacity-90"
            >
              <MaysLogo
                className="h-11 sm:h-12 w-auto block"
                title="Mays Textile"
              />
            </a>
            <p className="m-0 mb-5 text-[15px] text-[var(--text-muted)] max-w-[300px]">
              {copy.common.footerTagline}
            </p>
            <a
              href="/request-quote"
              onClick={(e) => handleLinkClick(e, '/request-quote')}
              className="anim-btn tap-target inline-block bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium text-[15px] px-5 py-3 rounded-[12px]"
            >
              {copy.common.requestQuote}
            </a>
          </div>

          <div className="flex-[1_1_160px]">
            <p className="m-0 mb-[14px] font-heading font-semibold text-[14px] text-[var(--text)]">
              {copy.common.companyHeading}
            </p>
            {NAV_PATHS.map((path) => (
              <a
                key={path}
                href={path}
                onClick={(e) => handleLinkClick(e, path)}
                className="block mb-2 last:mb-0 text-[15px] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
              >
                {copy.nav[path]}
              </a>
            ))}
          </div>

          <div className="flex-[1_1_200px]">
            <p className="m-0 mb-[14px] font-heading font-semibold text-[14px] text-[var(--text)]">
              {copy.common.contactHeading}
            </p>
            <p className="m-0 mb-2 text-[15px] text-[var(--text-muted)]">
              {CONTACT_INFO.address}
            </p>
            <p className="m-0 mb-2 text-[15px] text-[var(--text-muted)]">
              {CONTACT_INFO.email}
            </p>
            <p className="m-0 text-[15px] text-[var(--text-muted)]">
              {CONTACT_INFO.phone}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 items-center justify-between pt-6 text-[14px] text-[var(--text-muted)]">
          <span>{copy.common.copyright}</span>
          <span className="flex flex-wrap gap-2 items-center">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="anim-btn tap-target border border-[var(--border-strong)] hover:border-[var(--accent)] rounded-[12px] px-[14px] py-2 text-[14px] text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                {social.label}
              </a>
            ))}
            <ThemeToggle />
          </span>
        </div>
      </div>
    </footer>
  )
}
