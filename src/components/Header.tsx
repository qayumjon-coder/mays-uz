import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { useLocale } from '../context/useLocale'
import { NAV_PATHS, type Locale, type PageRoute } from '../data/siteContent'
import { MaysLogo } from './MaysLogo'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  currentRoute: PageRoute
  onNavigate: (route: PageRoute) => void
}

const LOCALES: Locale[] = ['en', 'ru', 'uz']

function hasNativePopover(): boolean {
  return (
    typeof HTMLElement !== 'undefined' &&
    Object.hasOwn(HTMLElement.prototype, 'popover')
  )
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const { locale, setLocale, copy } = useLocale()
  const menuId = useId()
  const [isWide, setIsWide] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const headerRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const isWideRef = useRef(false)
  const collapsedWidthRef = useRef(0)
  const prevLocaleRef = useRef(locale)
  const rafMeasureRef = useRef<number | null>(null)

  const closeMenu = useCallback(() => {
    const menuEl = menuRef.current
    if (!menuEl) return
    if (hasNativePopover() && menuEl.matches(':popover-open')) {
      menuEl.hidePopover()
    } else {
      setMenuOpen(false)
    }
  }, [])

  const measureLayout = useCallback((force = false) => {
    const headerEl = headerRef.current
    const innerEl = innerRef.current
    const menuEl = menuRef.current
    if (!headerEl || !innerEl || !menuEl) return

    const currentWidth = headerEl.clientWidth
    if (!force && !isWideRef.current && currentWidth <= collapsedWidthRef.current) {
      return
    }

    const nativePopover = hasNativePopover()
    const wasOpen =
      nativePopover && !isWideRef.current && menuEl.matches(':popover-open')

    headerEl.classList.add('is-measuring', 'is-wide')
    menuEl.removeAttribute('popover')
    menuEl.removeAttribute('data-fallback')
    menuEl.removeAttribute('data-open')

    const fits = innerEl.scrollWidth <= innerEl.clientWidth + 1

    if (fits) {
      isWideRef.current = true
      collapsedWidthRef.current = 0
      setIsWide(true)
      setMenuOpen(false)
    } else {
      isWideRef.current = false
      collapsedWidthRef.current = currentWidth
      headerEl.classList.remove('is-wide')
      if (nativePopover) {
        menuEl.setAttribute('popover', 'auto')
        if (wasOpen) {
          menuEl.showPopover()
        }
      } else {
        menuEl.setAttribute('data-fallback', 'true')
      }
      setIsWide(false)
    }

    if (rafMeasureRef.current !== null) {
      cancelAnimationFrame(rafMeasureRef.current)
    }
    rafMeasureRef.current = requestAnimationFrame(() => {
      rafMeasureRef.current = null
      headerEl.classList.remove('is-measuring')
    })
  }, [])

  useLayoutEffect(() => {
    const localeChanged = prevLocaleRef.current !== locale
    prevLocaleRef.current = locale
    measureLayout(localeChanged || true)
  }, [locale, measureLayout])

  useEffect(() => {
    const headerEl = headerRef.current
    const menuEl = menuRef.current
    if (!headerEl || !menuEl) return

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => measureLayout(false))
        : null

    if (ro) {
      ro.observe(headerEl)
      ro.observe(menuEl)
    }

    let cancelled = false
    document.fonts?.ready?.then(() => {
      if (!cancelled) measureLayout(true)
    })

    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent
      setMenuOpen(toggleEvent.newState === 'open')
    }
    menuEl.addEventListener('toggle', onToggle)

    return () => {
      cancelled = true
      ro?.disconnect()
      menuEl.removeEventListener('toggle', onToggle)
      if (rafMeasureRef.current !== null) {
        cancelAnimationFrame(rafMeasureRef.current)
      }
    }
  }, [measureLayout])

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
    closeMenu()
    onNavigate(route)
  }

  function handleLocaleSelect(code: Locale) {
    setLocale(code)
    if (!isWide) {
      closeMenu()
    }
  }

  function handleFallbackToggle() {
    if (hasNativePopover()) return
    const menuEl = menuRef.current
    if (!menuEl) return
    const next = !menuOpen
    menuEl.setAttribute('data-open', String(next))
    setMenuOpen(next)
  }

  return (
    <div
      style={{
        background: 'var(--header-bg)',
        borderColor: 'var(--header-border)',
        boxShadow: 'var(--header-shadow)',
      }}
      className="sticky top-0 z-50 backdrop-blur-[16px] border-b"
    >
      <header
        ref={headerRef}
        className={`site-header${isWide ? ' is-wide' : ''} w-full max-w-[1320px] mx-auto px-5 sm:px-10 py-3.5 box-border`}
      >
        <div
          ref={innerRef}
          className="header-inner flex items-center justify-between gap-4 lg:gap-8"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="tap-target inline-flex items-center text-[var(--text)] hover:text-[var(--text)] transition-opacity hover:opacity-80 shrink-0"
          >
            <MaysLogo
              className="h-7 sm:h-8 w-auto block"
              title="Mays Textile"
            />
          </a>

          <nav aria-label="Primary" className="site-nav flex items-center">
            <button
              type="button"
              popoverTarget={menuId}
              popoverTargetAction="toggle"
              aria-controls={menuId}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? copy.common.closeMenu : copy.common.menu}
              onClick={handleFallbackToggle}
              className="menu-button anim-btn tap-target inline-flex items-center justify-center gap-2 cursor-pointer rounded-[2px] border border-[var(--border-strong)] hover:border-[var(--text)] bg-transparent px-3.5 min-h-[40px] text-[0.8125rem] font-medium text-[var(--text)]"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
              >
                {menuOpen ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
              <span>{copy.common.menu}</span>
            </button>

            <div
              ref={menuRef}
              id={menuId}
              className="site-menu"
              data-open={!hasNativePopover() && menuOpen ? 'true' : undefined}
            >
              <ul className="site-menu-list list-none m-0 p-0">
                {NAV_PATHS.map((path) => {
                  const isActive = currentRoute === path
                  return (
                    <li key={path}>
                      <a
                        href={path}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, path)}
                        className={`tap-target transition-colors ${
                          isWide
                            ? `inline-flex items-center py-1 px-2 text-[0.875rem] border-b ${
                                isActive
                                  ? 'border-[var(--text)] text-[var(--text)] font-medium'
                                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                              }`
                            : `flex items-center justify-between px-3 py-2.5 text-[0.9375rem] ${
                                isActive
                                  ? 'text-[var(--text)] font-medium bg-[var(--bg-band)]'
                                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                              }`
                        }`}
                      >
                        <span>{copy.nav[path]}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="site-menu-actions">
                <div
                  role="group"
                  aria-label="Language"
                  className={`flex items-center gap-1 ${!isWide ? 'w-full' : ''}`}
                >
                  {LOCALES.map((code) => {
                    const isCurrent = locale === code
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleLocaleSelect(code)}
                        aria-current={isCurrent ? 'true' : undefined}
                        className={`cursor-pointer border-0 bg-transparent px-2 py-1.5 text-[0.75rem] uppercase tracking-[0.08em] transition-colors ${
                          !isWide ? 'flex-1' : ''
                        } ${
                          isCurrent
                            ? 'text-[var(--text)] font-semibold underline underline-offset-4 decoration-[var(--warm)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                        }`}
                      >
                        {code}
                      </button>
                    )
                  })}
                </div>

                <div className="desktop-theme-toggle">
                  <ThemeToggle compact />
                </div>

                <a
                  href="/request-quote"
                  onClick={(e) => handleLinkClick(e, '/request-quote')}
                  className={`anim-btn btn-primary tap-target !min-h-[40px] !py-2 !px-4 !text-[0.8125rem] text-center ${
                    !isWide ? 'w-full justify-center' : ''
                  }`}
                >
                  <span>{copy.common.requestQuote}</span>
                </a>
              </div>
            </div>
          </nav>

          <div className="mobile-theme-toggle">
            <ThemeToggle compact />
          </div>
        </div>
      </header>
    </div>
  )
}
