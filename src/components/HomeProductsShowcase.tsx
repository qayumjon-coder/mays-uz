import { useRef, type CSSProperties, type MouseEvent } from 'react'
import { useLocale } from '../context/useLocale'
import { PRODUCT_CATALOG, type PageRoute } from '../data/siteContent'
import { Reveal } from './Reveal'
import { useParallaxFallback } from './useParallaxFallback'

interface HomeProductsShowcaseProps {
  onNavigate: (route: PageRoute) => void
  onOpenProduct?: (productId: string) => void
}

/* Manteco clean editorial rhythm: 2-col -> panoramic -> asymmetric 7/5 -> panoramic */
const MANTECO_PLATES = [
  { span: 'lg:col-span-6', aspect: 'aspect-[4/3] lg:aspect-[5/4]', panoramic: false, from: 18, to: -12 },
  { span: 'lg:col-span-6', aspect: 'aspect-[4/3] lg:aspect-[5/4]', panoramic: false, from: 36, to: -20 },
  { span: 'lg:col-span-12', aspect: 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]', panoramic: true, from: 16, to: -12 },
  { span: 'lg:col-span-7', aspect: 'aspect-[4/3] lg:aspect-[16/11]', panoramic: false, from: 26, to: -16 },
  { span: 'lg:col-span-5', aspect: 'aspect-[4/3] lg:aspect-[4/4]', panoramic: false, from: 40, to: -22 },
  { span: 'lg:col-span-12', aspect: 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]', panoramic: true, from: 18, to: -14 },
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
      className="bg-[var(--bg)] py-24 sm:py-32 overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 box-border">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <p className="eyebrow-label m-0 mb-4">
                {copy.productsPage.eyebrow}
              </p>
              <h2 className="m-0 font-heading font-bold text-[clamp(2rem,1.4rem+2.2vw,3.15rem)] leading-[1.08] tracking-[-0.025em] max-w-[620px]">
                {copy.productsPage.title}
              </h2>
            </div>

            <a
              href="/products"
              onClick={handleAllProductsClick}
              className="editorial-link tap-target text-[var(--text)]"
            >
              <span>{copy.home.viewAllProducts}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        {/* Pure Manteco Full-Bleed Plates: Title + 1 Line + Link only */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {PRODUCT_CATALOG.map((product, idx) => {
            const name = copy.productsPage.productNames[product.id]
            const spec = copy.hero.garments[idx]?.spec ?? ''
            const plate = MANTECO_PLATES[idx % MANTECO_PLATES.length]

            return (
              <div
                key={product.id}
                data-parallax-from={plate.from}
                data-parallax-to={plate.to}
                style={
                  {
                    '--parallax-from': `${plate.from}px`,
                    '--parallax-to': `${plate.to}px`,
                  } as CSSProperties
                }
                className={`parallax-layer h-full ${plate.span}`}
              >
                <a
                  href={`/products/${product.id}`}
                  onClick={(e) => handleProductClick(e, product.id)}
                  className={`group relative isolate block w-full h-full ${plate.aspect} overflow-hidden bg-[#141413] text-[#FAF7F3] after:pointer-events-none after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--bg)] after:z-20`}
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <img
                      src={product.image}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center block"
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(15, 14, 13, 0.88) 0%, rgba(15, 14, 13, 0.28) 45%, rgba(15, 14, 13, 0.04) 100%)',
                      }}
                      className="pointer-events-none absolute inset-0"
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-9 max-w-[540px]">
                    <h3
                      className={`m-0 mb-1.5 font-heading font-bold leading-[1.08] tracking-[-0.02em] text-[#FAF7F3] ${
                        plate.panoramic
                          ? 'text-[clamp(1.75rem,1.25rem+1.8vw,2.65rem)]'
                          : 'text-[clamp(1.5rem,1.15rem+1.2vw,2.1rem)]'
                      }`}
                    >
                      {name}
                    </h3>
                    <p className="m-0 mb-5 text-[0.9375rem] text-[#DDD7CD] leading-[1.5]">
                      {spec}
                    </p>
                    <span className="inline-flex items-center gap-2 pb-1 border-b border-[#FAF7F3]/70 text-[0.8125rem] uppercase tracking-[0.1em] font-medium text-[#FAF7F3] transition-all duration-200 group-hover:border-[#E0986E] group-hover:gap-3">
                      <span>{copy.home.productCardCta}</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
