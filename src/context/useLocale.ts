import { createContext, useContext } from 'react'
import type { Locale, SiteCopy } from '../data/siteContent'

export interface LocaleContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  copy: SiteCopy
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    throw new Error('useLocale must be used inside LocaleProvider')
  }
  return ctx
}
