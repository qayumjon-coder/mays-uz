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
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 pt-14 sm:pt-18 pb-8 box-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border)]">
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-block mb-4 text-[var(--text)] hover:text-[var(--text)] transition-opacity hover:opacity-85"
              >
                <MaysLogo
                  className="h-9 sm:h-10 w-auto block"
                  title="Mays Textile"
                />
              </a>
              <p className="m-0 text-[0.975rem] text-[var(--text-muted)] max-w-[320px] leading-[1.6]">
                {copy.common.footerTagline}
              </p>
            </div>

            <div>
              <a
                href="/request-quote"
                onClick={(e) => handleLinkClick(e, '/request-quote')}
                className="editorial-link tap-target text-[var(--text)]"
              >
                <span>{copy.common.requestQuote}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="m-0 mb-4 text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-[var(--text-muted)]">
              {copy.common.companyHeading}
            </p>
            <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
              {NAV_PATHS.map((path) => (
                <li key={path}>
                  <a
                    href={path}
                    onClick={(e) => handleLinkClick(e, path)}
                    className="inline-block text-[0.9375rem] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                  >
                    {copy.nav[path]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="m-0 mb-4 text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-[var(--text-muted)]">
              {copy.common.contactHeading}
            </p>
            <div className="flex flex-col gap-2.5 text-[0.9375rem] text-[var(--text-muted)]">
              <p className="m-0 text-[var(--text)]">{CONTACT_INFO.address}</p>
              <p className="m-0">{CONTACT_INFO.email}</p>
              <p className="m-0">{CONTACT_INFO.phone}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 items-center justify-between pt-6 text-[0.875rem] text-[var(--text-muted)]">
          <span>{copy.common.copyright}</span>
          <span className="flex flex-wrap gap-5 items-center">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="tap-target text-[0.8125rem] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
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
