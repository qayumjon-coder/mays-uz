import { useRef, type CSSProperties, type MouseEvent } from 'react'
import { useLocale } from '../context/useLocale'
import { PRODUCT_CATALOG, type PageRoute } from '../data/siteContent'
import { Reveal } from './Reveal'
import { useParallaxFallback } from './useParallaxFallback'

interface HomeProductsShowcaseProps {
  onNavigate: (route: PageRoute) => void
  onOpenProduct?: (productId: string) => void
}

const STAR_PATH =
  'M12 0C12.6 7 17 11.4 24 12C17 12.6 12.6 17 12 24C11.4 17 7 12.6 0 12C7 11.4 11.4 7 12 0Z'

const COLUMN_PARALLAX = [
  { from: 26, to: -18 },
  { from: 56, to: -34 },
  { from: 16, to: -10 },
] as const

export function HomeProductsShowcase({
  onNavigate,
  onOpenProduct,
}: HomeProductsShowcaseProps) {
  const { copy } = useLocale()
  const sectionRef = useRef<HTMLElement>(null)
  useParallaxFallback(sectionRef)

  function handleProductClick(
    event: MouseEvent<HTMLAnchorElement>,
    productId: string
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
    if (onOpenProduct) {
      onOpenProduct(productId)
    } else {
      onNavigate('/products')
    }
  }

  function handleAllProductsClick(event: MouseEvent<HTMLAnchorElement>) {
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
    onNavigate('/products')
  }

  return (
    <section
      ref={sectionRef}
      aria-label={copy.productsPage.eyebrow}
      className="border-y border-[var(--border)] bg-[var(--bg-band)] py-24 sm:py-28 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 box-border">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12 sm:mb-14">
            <div>
              <p className="m-0 mb-3 text-[14px] text-[var(--accent-text)] font-medium">
                {copy.productsPage.eyebrow}
              </p>
              <h2 className="m-0 font-heading font-extrabold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] max-w-[600px]">
                {copy.productsPage.title}
              </h2>
            </div>

            <a
              href="/products"
              onClick={handleAllProductsClick}
              className="anim-btn tap-target inline-flex items-center gap-2 border border-[var(--border-strong)] hover:border-[var(--accent)] bg-[var(--surface)] rounded-[12px] px-4 py-2.5 text-[15px] font-medium text-[var(--text)]"
            >
              <span>{copy.home.viewAllProducts}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {PRODUCT_CATALOG.map((product, idx) => {
            const name = copy.productsPage.productNames[product.id]
            const categoryLabel =
              copy.productsPage.categories[product.categoryKey]
            const spec = copy.hero.garments[idx]?.spec ?? ''
            const num = String(idx + 1).padStart(2, '0')
            const colParallax = COLUMN_PARALLAX[idx % COLUMN_PARALLAX.length]

            return (
              <div
                key={product.id}
                data-parallax-from={colParallax.from}
                data-parallax-to={colParallax.to}
                style={
                  {
                    '--parallax-from': `${colParallax.from}px`,
                    '--parallax-to': `${colParallax.to}px`,
                  } as CSSProperties
                }
                className="parallax-layer h-full"
              >
                <a
                  href={`/products/${product.id}`}
                  onClick={(e) => handleProductClick(e, product.id)}
                  className="group anim-card h-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] rounded-[24px] p-5 flex flex-col justify-between box-border transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] w-full rounded-[16px] bg-[var(--bg)] border border-[var(--border)] mb-5 p-4 relative overflow-hidden flex flex-col justify-between box-border">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="parallax-sparkle pointer-events-none absolute -right-5 -bottom-5 w-24 h-24 rotate-[14deg]"
                      >
                        <path
                          fill="#2F6BFF"
                          style={{ fillOpacity: 'var(--star-fill-opacity)' }}
                          d={STAR_PATH}
                        />
                      </svg>

                      <div className="flex items-center justify-between gap-2 relative z-10">
                        <span className="inline-block rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-[12px] font-medium text-[var(--text-muted)]">
                          {categoryLabel}
                        </span>
                        <span className="font-heading font-semibold text-[13px] text-[var(--accent-text)]">
                          {num}
                        </span>
                      </div>

                      <span className="relative z-10 text-[13px] text-[var(--text-muted)]">
                        {product.photoLabel}
                      </span>
                    </div>

                    <h3 className="m-0 mb-1.5 font-heading font-semibold text-[22px] text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                      {name}
                    </h3>
                    <p className="m-0 mb-5 text-[15px] text-[var(--text-muted)]">
                      {spec}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--accent-text)]">
                    <span>{copy.home.productCardCta}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
