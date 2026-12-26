import { useState, type MouseEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import {
  PRODUCT_CATALOG,
  type ProductCategoryKey,
} from '../data/siteContent'

interface ProductsPageProps {
  initialCategory?: ProductCategoryKey
  onOpenProduct: (productId: string) => void
  onRequestProductQuote: (productName: string) => void
}

const FILTER_KEYS: ProductCategoryKey[] = ['all', 'tops', 'bottoms', 'sleepwear']

export function ProductsPage({
  initialCategory = 'all',
  onOpenProduct,
  onRequestProductQuote,
}: ProductsPageProps) {
  const { copy } = useLocale()
  const [activeCategory, setActiveCategory] =
    useState<ProductCategoryKey>(initialCategory)

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter((item) => item.categoryKey === activeCategory)

  function handleQuoteClick(
    event: MouseEvent<HTMLAnchorElement>,
    productName: string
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
    onRequestProductQuote(productName)
  }

  return (
    <>
      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pt-16 sm:pt-20 pb-12 box-border">
          <p className="hero-enter eyebrow-label m-0 mb-4">
            {copy.productsPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-bold text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.04] tracking-[-0.03em] max-w-[820px]">
            {copy.productsPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[1.0625rem] text-[var(--text-muted)] max-w-[58ch]">
            {copy.productsPage.subtitle}
          </p>

          <div
            role="group"
            aria-label="Product categories"
            className="hero-enter hero-delay-3 flex flex-wrap gap-x-8 gap-y-2 border-b border-[var(--border)] mt-10"
          >
            {FILTER_KEYS.map((catKey) => {
              const isSelected = activeCategory === catKey
              return (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => setActiveCategory(catKey)}
                  aria-pressed={isSelected}
                  className={`tap-target cursor-pointer bg-transparent border-0 border-b-2 pb-3.5 pt-1 text-[0.875rem] transition-colors -mb-[1px] ${
                    isSelected
                      ? 'border-[var(--warm)] text-[var(--text)] font-semibold'
                      : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {copy.productsPage.categories[catKey]}
                </button>
              )
            })}
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1320px] mx-auto px-5 sm:px-10 pb-24 box-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product, idx) => {
              const productName = copy.productsPage.productNames[product.id]

              return (
                <Reveal key={product.id} delayMs={(idx % 3) * 55}>
                  <article className="h-full flex flex-col box-border">
                    <a
                      href={`/products/${product.id}`}
                      onClick={(e) => {
                        if (
                          e.metaKey ||
                          e.ctrlKey ||
                          e.shiftKey ||
                          e.altKey ||
                          e.button !== 0
                        ) {
                          return
                        }
                        e.preventDefault()
                        onOpenProduct(product.id)
                      }}
                      className="group block overflow-hidden mb-5"
                    >
                      <div
                        data-picture-slot=""
                        className="w-full aspect-[4/3] bg-[var(--bg-band)] overflow-hidden"
                      >
                        <img
                          src={product.image}
                          alt={productName}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </a>

                    <div className="flex-1 flex flex-col">
                      <div className="flex items-baseline justify-between gap-3 mb-2">
                        <h2 className="m-0 font-heading font-semibold text-[1.375rem] tracking-[-0.015em]">
                          <a
                            href={`/products/${product.id}`}
                            onClick={(e) => {
                              if (
                                e.metaKey ||
                                e.ctrlKey ||
                                e.shiftKey ||
                                e.altKey ||
                                e.button !== 0
                              ) {
                                return
                              }
                              e.preventDefault()
                              onOpenProduct(product.id)
                            }}
                            className="text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
                          >
                            {productName}
                          </a>
                        </h2>
                        <span className="text-[0.8125rem] text-[var(--accent-text)] font-medium tabular-nums shrink-0">
                          {product.weight}
                        </span>
                      </div>

                      <p className="m-0 mb-5 text-[0.9375rem] text-[var(--text-muted)]">
                        {product.fabric} · {product.moq}
                      </p>

                      <div className="mt-auto">
                        <a
                          href="/request-quote"
                          onClick={(e) => handleQuoteClick(e, productName)}
                          className="editorial-link tap-target text-[var(--text)] !text-[0.8125rem]"
                        >
                          <span>
                            {copy.productsPage.quoteButtonPrefix} {productName}
                          </span>
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </section>
      </SparkleSection>
    </>
  )
}
