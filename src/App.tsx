import Lenis from 'lenis'
import { useEffect, useRef, useState } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { PAGE_TITLES, type PageRoute } from './data/siteContent'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ManufacturingPage } from './pages/ManufacturingPage'
import { QualityPage } from './pages/QualityPage'

function resolveRoute(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (
    normalized === '/' ||
    normalized === '/about' ||
    normalized === '/manufacturing' ||
    normalized === '/quality' ||
    normalized === '/contact'
  ) {
    return normalized
  }
  return '/'
}

function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname)
  )
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      anchors: true,
    })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLES[route]
    document.documentElement.lang = 'en'
    lenisRef.current?.resize()
  }, [route])

  useEffect(() => {
    function handlePopState() {
      setRoute(resolveRoute(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function handleNavigate(nextRoute: PageRoute) {
    if (nextRoute !== route) {
      window.history.pushState(null, '', nextRoute)
      setRoute(nextRoute)
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  function handleScrollToTarget(selector: string) {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { duration: 1.1 })
      return
    }
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex flex-col min-h-full relative isolate overflow-x-clip bg-[var(--bg)] text-[var(--text)] font-sans text-[16px] leading-[1.6]">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Header currentRoute={route} onNavigate={handleNavigate} />

      <main
        key={route}
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex flex-col page-transition"
      >
        {route === '/' && (
          <HomePage
            onNavigate={handleNavigate}
            onScrollToTarget={handleScrollToTarget}
          />
        )}
        {route === '/about' && <AboutPage />}
        {route === '/manufacturing' && <ManufacturingPage />}
        {route === '/quality' && <QualityPage />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
