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
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-12 box-border">
          <p className="hero-enter m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
            {copy.productsPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-extrabold text-[clamp(34px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em] max-w-[820px]">
            {copy.productsPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[18px] text-[var(--text-muted)] max-w-[640px]">
            {copy.productsPage.subtitle}
          </p>

          <div
            role="group"
            aria-label="Product categories"
            className="hero-enter hero-delay-3 flex flex-wrap gap-2 mt-8"
          >
            {FILTER_KEYS.map((catKey) => {
              const isSelected = activeCategory === catKey
              return (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => setActiveCategory(catKey)}
                  aria-pressed={isSelected}
                  className={`anim-btn tap-target cursor-pointer px-[18px] py-[10px] rounded-[12px] text-[15px] leading-[1.4] transition-colors ${
                    isSelected
                      ? 'bg-[var(--accent)] text-white font-medium border border-[var(--accent)]'
                      : 'border border-[var(--border-strong)] bg-transparent text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)]'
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
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-[72px] box-border">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-4">
            {filteredProducts.map((product, idx) => {
              const productName = copy.productsPage.productNames[product.id]
              const categoryLabel =
                copy.productsPage.categories[product.categoryKey]
              const specRows = [
                {
                  label: copy.productsPage.specLabels.fabric,
                  value: product.fabric,
                },
                {
                  label: copy.productsPage.specLabels.sizes,
                  value: product.sizes,
                },
                {
                  label: copy.productsPage.specLabels.colors,
                  value: product.colors,
                },
                { label: copy.productsPage.specLabels.moq, value: product.moq },
                {
                  label: copy.productsPage.specLabels.leadTime,
                  value: product.leadTime,
                },
              ]

              return (
                <Reveal key={product.id} delayMs={(idx % 3) * 55}>
                  <article className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-2 flex flex-col box-border">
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
                      className="block rounded-[12px] focus-visible:outline-2"
                    >
                      <div
                        data-picture-slot=""
                        className="w-full aspect-[4/3] bg-[var(--bg-band)] rounded-[12px] flex items-center justify-center text-[var(--text-muted)] text-[14px]"
                      >
                        {product.photoLabel}
                      </div>
                    </a>

                    <div className="px-3 pt-5 pb-3 flex-1 flex flex-col">
                      <p className="m-0 mb-1 text-[13px] text-[var(--accent-text)] font-medium">
                        {categoryLabel}
                      </p>
                      <h2 className="m-0 mb-4 font-heading font-semibold text-[22px]">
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

                      <div>
                        {specRows.map((row) => (
                          <div
                            key={row.label}
                            className="flex justify-between gap-3 py-[10px] border-t border-[var(--border)] text-[15px]"
                          >
                            <span className="text-[var(--text-muted)]">
                              {row.label}
                            </span>
                            <span className="text-[var(--text)]">
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      <a
                        href="/request-quote"
                        onClick={(e) => handleQuoteClick(e, productName)}
                        className="anim-btn tap-target block text-center mt-auto pt-4"
                      >
                        <span className="block w-full border border-[var(--border-strong)] hover:border-[var(--accent)] text-[var(--text)] font-medium p-3 rounded-[12px] transition-colors">
                          {copy.productsPage.quoteButtonPrefix} {productName}
                        </span>
                      </a>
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
