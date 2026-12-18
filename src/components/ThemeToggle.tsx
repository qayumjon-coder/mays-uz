import { useEffect, useState } from 'react'
import { useLocale } from '../context/useLocale'

type Scheme = 'light' | 'dark'

function getSystemScheme(): Scheme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'dark'
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function getStoredOverride(): Scheme | null {
  try {
    const val = localStorage.getItem('color-scheme')
    return val === 'light' || val === 'dark' ? val : null
  } catch {
    return null
  }
}

function syncMetaTag(override: Scheme | null) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.setAttribute('content', override ?? 'light dark')
  }
}

interface ThemeToggleProps {
  compact?: boolean
}

const THEME_CHANGE_EVENT = 'mays-theme-change'

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { copy } = useLocale()
  const [override, setOverride] = useState<Scheme | null>(() =>
    getStoredOverride()
  )
  const [systemScheme, setSystemScheme] = useState<Scheme>(() =>
    getSystemScheme()
  )

  useEffect(() => {
    syncMetaTag(override)
  }, [override])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onMediaChange = (e: MediaQueryListEvent) => {
      setSystemScheme(e.matches ? 'dark' : 'light')
    }
    const syncOverride = () => {
      setOverride(getStoredOverride())
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        syncOverride()
      }
    }
    mq.addEventListener('change', onMediaChange)
    window.addEventListener('storage', onStorage)
    window.addEventListener(THEME_CHANGE_EVENT, syncOverride)
    return () => {
      mq.removeEventListener('change', onMediaChange)
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(THEME_CHANGE_EVENT, syncOverride)
    }
  }, [])

  const currentScheme: Scheme = override ?? systemScheme
  const targetScheme: Scheme = currentScheme === 'dark' ? 'light' : 'dark'
  const themeName =
    targetScheme === 'light'
      ? copy.common.switchToLight
      : copy.common.switchToDark
  const label = themeName

  function handleToggle() {
    const sys = getSystemScheme()
    const nextOverride: Scheme | null = targetScheme === sys ? null : targetScheme
    try {
      if (nextOverride) {
        localStorage.setItem('color-scheme', nextOverride)
      } else {
        localStorage.removeItem('color-scheme')
      }
    } catch {
      // Storage may be blocked; meta update still applies the theme
    }
    syncMetaTag(nextOverride)
    setOverride(nextOverride)
    window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT))
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={override !== null}
        aria-label={label}
        title={label}
        className="anim-btn tap-target inline-flex items-center justify-center w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] cursor-pointer rounded-[12px] border border-[var(--border-strong)] bg-transparent text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)]"
      >
        {targetScheme === 'light' ? (
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        )}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={override !== null}
      className="anim-btn tap-target cursor-pointer rounded-[12px] border border-[var(--border-strong)] bg-transparent px-[14px] py-2 text-[14px] leading-[1.6] text-[var(--text-muted)] hover:text-[var(--text)]"
    >
      {themeName}
    </button>
  )
}
