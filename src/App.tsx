import Lenis from 'lenis'
import { useEffect, useRef, useState } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { LocaleProvider } from './context/LocaleContext'
import { useLocale } from './context/useLocale'
import type { PageRoute } from './data/siteContent'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ManufacturingPage } from './pages/ManufacturingPage'
import { ProductsPage } from './pages/ProductsPage'
import { QualityPage } from './pages/QualityPage'

function resolveRoute(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === '/process') {
    return '/manufacturing'
  }
  if (
    normalized === '/' ||
    normalized === '/about' ||
    normalized === '/products' ||
    normalized === '/manufacturing' ||
    normalized === '/quality' ||
    normalized === '/contact'
  ) {
    return normalized
  }
  return '/'
}

function AppShell() {
  const { copy } = useLocale()
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname)
  )
  const [processStep, setProcessStep] = useState(0)
  const [quoteProduct, setQuoteProduct] = useState<string | null>(null)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      anchors: {
        offset: -84,
      },
    })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    document.title = copy.titles[route]
    lenisRef.current?.resize()
  }, [copy.titles, route])

  useEffect(() => {
    function handlePopState() {
      setRoute(resolveRoute(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function handleNavigate(nextRoute: PageRoute) {
    if (nextRoute !== '/contact') {
      setQuoteProduct(null)
    }
    if (nextRoute === '/manufacturing') {
      setProcessStep(0)
    }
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

  function handleOpenProcessStep(stepIndex: number) {
    setProcessStep(stepIndex)
    setQuoteProduct(null)
    window.history.pushState(null, '', '/manufacturing')
    setRoute('/manufacturing')
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  function handleRequestProductQuote(productName: string) {
    setQuoteProduct(productName)
    window.history.pushState(null, '', '/contact')
    setRoute('/contact')
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  function handleScrollToTarget(selector: string) {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { duration: 1.1, offset: -84 })
      return
    }
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex flex-col min-h-full relative isolate overflow-x-clip bg-[var(--bg)] text-[var(--text)] font-sans text-[16px] leading-[1.6]">
      <a href="#main-content" className="skip-link visually-hidden">
        {copy.common.skipToContent}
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
            onSelectProcessStep={handleOpenProcessStep}
          />
        )}
        {route === '/about' && <AboutPage />}
        {route === '/products' && (
          <ProductsPage onRequestProductQuote={handleRequestProductQuote} />
        )}
        {route === '/manufacturing' && (
          <ManufacturingPage
            key={`manufacturing-${processStep}`}
            initialStep={processStep}
            onNavigate={handleNavigate}
          />
        )}
        {route === '/quality' && <QualityPage />}
        {route === '/contact' && (
          <ContactPage
            key={`contact-${quoteProduct ?? 'default'}`}
            prefillProduct={quoteProduct}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

function App() {
  return (
    <LocaleProvider>
      <AppShell />
    </LocaleProvider>
  )
}

export default App
