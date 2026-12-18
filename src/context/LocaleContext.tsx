import { useEffect, useState, type ReactNode } from 'react'
import { SITE_COPY, type Locale } from '../data/siteContent'
import { LocaleContext } from './useLocale'

function getInitialLocale(): Locale {
  try {
    const stored = localStorage.getItem('mays-locale')
    if (stored === 'en' || stored === 'ru' || stored === 'uz') {
      return stored
    }
  } catch {
    // Storage may be disabled in restricted browsing contexts
  }
  return 'en'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => getInitialLocale())

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  function setLocale(next: Locale) {
    setLocaleState(next)
    try {
      localStorage.setItem('mays-locale', next)
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <LocaleContext.Provider
      value={{ locale, setLocale, copy: SITE_COPY[locale] }}
    >
      {children}
    </LocaleContext.Provider>
  )
}
