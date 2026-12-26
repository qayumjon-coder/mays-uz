import Lenis from 'lenis'
import { useEffect, useRef, useState } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MaysLoader } from './components/MaysLoader'
import { LocaleProvider } from './context/LocaleContext'
import { PageTransitionProvider } from './context/PageTransitionContext'
import { useLocale } from './context/useLocale'
import {
  PRODUCT_CATALOG,
  type PageRoute,
  type ProductCategoryKey,
} from './data/siteContent'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ManufacturingPage } from './pages/ManufacturingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { ProductsPage } from './pages/ProductsPage'
import { QualityPage } from './pages/QualityPage'
import { QuoteRequestPage } from './pages/QuoteRequestPage'

function resolveProductId(pathname: string): string | null {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (!normalized.startsWith('/products/')) return null
  const slug = normalized.slice('/products/'.length)
  return PRODUCT_CATALOG.some((item) => item.id === slug) ? slug : null
}

function resolveRoute(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === '/process') {
    return '/manufacturing'
  }
  if (normalized === '/quote' || normalized === '/request-quote') {
    return '/request-quote'
  }
  if (normalized.startsWith('/products/')) {
    return resolveProductId(normalized) ? '/products' : '/404'
  }
  if (
    normalized === '/' ||
    normalized === '/about' ||
    normalized === '/products' ||
    normalized === '/manufacturing' ||
    normalized === '/quality' ||
    normalized === '/contact' ||
    normalized === '/404'
  ) {
    return normalized
  }
  return '/404'
}

function AppShell() {
  const { copy } = useLocale()
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname)
  )
  const [activeProductId, setActiveProductId] = useState<string | null>(() =>
    resolveProductId(window.location.pathname)
  )
  const [productCategory, setProductCategory] =
    useState<ProductCategoryKey>('all')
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
    if (route === '/products' && activeProductId) {
      const name = copy.productsPage.productNames[activeProductId]
      document.title = name ? `${name} — Mays Textile` : copy.titles[route]
    } else {
      document.title = copy.titles[route]
    }
    lenisRef.current?.resize()
  }, [copy.titles, copy.productsPage.productNames, route, activeProductId])

  useEffect(() => {
    function handlePopState() {
      setRoute(resolveRoute(window.location.pathname))
      setActiveProductId(resolveProductId(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function scrollToTopImmediate() {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  function handleNavigate(nextRoute: PageRoute) {
    if (nextRoute !== '/contact' && nextRoute !== '/request-quote') {
      setQuoteProduct(null)
    }
    if (nextRoute === '/manufacturing') {
      setProcessStep(0)
    }
    if (nextRoute === '/products') {
      setActiveProductId(null)
      setProductCategory('all')
    } else {
      setActiveProductId(null)
    }
    if (nextRoute !== route || window.location.pathname !== nextRoute) {
      window.history.pushState(null, '', nextRoute)
      setRoute(nextRoute)
    }
    scrollToTopImmediate()
  }

  function handleOpenProducts(category: ProductCategoryKey = 'all') {
    setQuoteProduct(null)
    setActiveProductId(null)
    setProductCategory(category)
    if (window.location.pathname !== '/products') {
      window.history.pushState(null, '', '/products')
    }
    setRoute('/products')
    scrollToTopImmediate()
  }

  function handleOpenProduct(productId: string) {
    setQuoteProduct(null)
    setActiveProductId(productId)
    const nextPath = `/products/${productId}`
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath)
    }
    setRoute('/products')
    scrollToTopImmediate()
  }

  function handleOpenProcessStep(stepIndex: number) {
    setProcessStep(stepIndex)
    setQuoteProduct(null)
    setActiveProductId(null)
    window.history.pushState(null, '', '/manufacturing')
    setRoute('/manufacturing')
    scrollToTopImmediate()
  }

  function handleRequestProductQuote(productName: string) {
    setQuoteProduct(productName)
    setActiveProductId(null)
    window.history.pushState(null, '', '/request-quote')
    setRoute('/request-quote')
    scrollToTopImmediate()
  }

  function handleScrollToTarget(selector: string) {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { duration: 1.1, offset: -84 })
      return
    }
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleScrollToY(y: number, immediate = false) {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(
        y,
        immediate ? { immediate: true } : { duration: 0.9 }
      )
      return
    }
    window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })
  }

  return (
    <div className="flex flex-col min-h-full relative isolate overflow-x-clip bg-[var(--bg)] text-[var(--text)] font-sans text-[16px] leading-[1.6]">
      <div aria-hidden="true" className="cotton-grain" />
      <MaysLoader />
      <a href="#main-content" className="skip-link visually-hidden">
        {copy.common.skipToContent}
      </a>

      <Header currentRoute={route} onNavigate={handleNavigate} />

      <main
        key={`${route}-${activeProductId ?? productCategory}`}
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex flex-col page-transition"
      >
        {route === '/' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenProduct={handleOpenProduct}
            onScrollToTarget={handleScrollToTarget}
            onSelectProcessStep={handleOpenProcessStep}
          />
        )}
        {route === '/about' && <AboutPage onNavigate={handleNavigate} />}
        {route === '/products' &&
          (activeProductId ? (
            <ProductDetailPage
              key={activeProductId}
              productId={activeProductId}
              onOpenProducts={handleOpenProducts}
              onOpenProduct={handleOpenProduct}
              onRequestProductQuote={handleRequestProductQuote}
            />
          ) : (
            <ProductsPage
              initialCategory={productCategory}
              onOpenProduct={handleOpenProduct}
              onRequestProductQuote={handleRequestProductQuote}
            />
          ))}
        {route === '/manufacturing' && (
          <ManufacturingPage
            key={`manufacturing-${processStep}`}
            initialStep={processStep}
            onNavigate={handleNavigate}
            onScrollToY={handleScrollToY}
          />
        )}
        {route === '/quality' && <QualityPage />}
        {route === '/contact' && (
          <ContactPage
            key={`contact-${quoteProduct ?? 'default'}`}
            prefillProduct={quoteProduct}
          />
        )}
        {route === '/request-quote' && (
          <QuoteRequestPage
            key={`quote-${quoteProduct ?? 'default'}`}
            prefillProduct={quoteProduct}
          />
        )}
        {route === '/404' && <NotFoundPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

function App() {
  return (
    <LocaleProvider>
      <PageTransitionProvider>
        <AppShell />
      </PageTransitionProvider>
    </LocaleProvider>
  )
}

export default App
