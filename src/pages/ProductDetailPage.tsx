import { useState, type MouseEvent } from 'react'
import { CtaBanner } from '../components/CtaBanner'
import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import {
  PRODUCT_CATALOG,
  type ProductCategoryKey,
} from '../data/siteContent'
import { STOCK_SWATCHES, TEXTILE_CONTENT } from '../data/textileContent'

interface ProductDetailPageProps {
  productId: string
  onOpenProducts: (category?: ProductCategoryKey) => void
  onOpenProduct: (productId: string) => void
  onRequestProductQuote: (productName: string) => void
}

const SIZE_ROWS = ['S', 'M', 'L', 'XL', 'XXL'] as const
const GALLERY_INDICES = [0, 1, 2, 3] as const

export function ProductDetailPage({
  productId,
  onOpenProducts,
  onOpenProduct,
  onRequestProductQuote,
}: ProductDetailPageProps) {
  const { locale, copy } = useLocale()
  const textileCopy = TEXTILE_CONTENT[locale]
  const [selectedPhoto, setSelectedPhoto] = useState(0)
  const [selectedTierId, setSelectedTierId] = useState(
    textileCopy.orderEstimator.tiers[0].id
  )
  const [techSheetRequested, setTechSheetRequested] = useState(false)

  const activeTier =
    textileCopy.orderEstimator.tiers.find((t) => t.id === selectedTierId) ??
    textileCopy.orderEstimator.tiers[0]

  const product =
    PRODUCT_CATALOG.find((item) => item.id === productId) ?? PRODUCT_CATALOG[3]
  const productName = copy.productsPage.productNames[product.id]
  const categoryLabel = copy.productsPage.categories[product.categoryKey]
  const detailCopy = copy.productDetailPage
  const description = detailCopy.descriptions[product.id] ?? ''
  const measurementCols = detailCopy.measurementColumns[product.categoryKey]

  const specRows = [
    { label: copy.productsPage.specLabels.fabric, value: product.fabric },
    { label: copy.productsPage.specLabels.weight, value: product.weight },
    { label: copy.productsPage.specLabels.sizes, value: product.sizes },
    { label: copy.productsPage.specLabels.moq, value: product.moq },
    { label: copy.productsPage.specLabels.leadTime, value: product.leadTime },
  ]

  const currentIdx = PRODUCT_CATALOG.findIndex((item) => item.id === product.id)
  const otherProducts =
    product.id === 'hoodies'
      ? PRODUCT_CATALOG.filter((item) =>
          ['t-shirts', 'sweatshirts', 'joggers'].includes(item.id)
        )
      : [1, 2, 3].map(
          (offset) =>
            PRODUCT_CATALOG[(currentIdx + offset) % PRODUCT_CATALOG.length]
        )

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    action: () => void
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
    action()
  }

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="w-full max-w-[1320px] mx-auto box-border px-5 sm:px-10 pt-7 text-[0.8125rem] text-[var(--text-muted)]"
      >
        <a
          href="/products"
          onClick={(e) => handleNavClick(e, () => onOpenProducts('all'))}
          className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
        >
          {copy.nav['/products']}
        </a>{' '}
        /{' '}
        <a
          href="/products"
          onClick={(e) =>
            handleNavClick(e, () => onOpenProducts(product.categoryKey))
          }
          className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
        >
          {categoryLabel}
        </a>{' '}
        / <span className="text-[var(--text)] font-medium">{productName}</span>
      </nav>

      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1320px] mx-auto box-border px-5 sm:px-10 pt-8 pb-20 sm:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6 min-w-0 w-full">
            <div className="mb-3">
              <div
                data-picture-slot=""
                className="w-full aspect-[4/5] bg-[var(--bg-band)] overflow-hidden"
              >
                <img
                  src={product.gallery[selectedPhoto] ?? product.image}
                  alt={
                    selectedPhoto === 0
                      ? `${productName} ${detailCopy.mainPhotoSuffix}`
                      : `${productName} — ${selectedPhoto + 1}`
                  }
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {GALLERY_INDICES.map((idx) => {
                const isActive = selectedPhoto === idx
                const thumbSrc = product.gallery[idx] ?? product.image
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhoto(idx)}
                    aria-label={`${productName} ${idx + 1}`}
                    aria-pressed={isActive}
                    className={`min-h-[44px] cursor-pointer p-0 border bg-transparent transition-[border-color,opacity] ${
                      isActive
                        ? 'border-[var(--warm)] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span
                      data-picture-slot=""
                      className="block w-full aspect-square bg-[var(--bg-band)] overflow-hidden"
                    >
                      <img
                        src={thumbSrc}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 w-full">
            <p className="hero-enter eyebrow-label m-0 mb-3">
              {categoryLabel}
            </p>
            <h1 className="hero-enter hero-delay-1 m-0 mb-4 font-heading font-bold text-[clamp(2.25rem,1.5rem+2.8vw,3.75rem)] leading-[1.05] tracking-[-0.03em]">
              {productName}
            </h1>
            <p className="hero-enter hero-delay-2 m-0 mb-8 text-[1.0625rem] text-[var(--text-muted)] leading-[1.65]">
              {description}
            </p>

            <div className="mb-8">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between gap-4 py-3 border-t border-[var(--border)] text-[0.9375rem]"
                >
                  <span className="text-[var(--text-muted)]">{row.label}</span>
                  <span className="text-[var(--text)] font-medium text-right">{row.value}</span>
                </div>
              ))}
              <div className="flex justify-between items-center gap-4 py-3 border-y border-[var(--border)] text-[0.9375rem]">
                <span className="text-[var(--text-muted)]">{textileCopy.swatchLabel}</span>
                <span className="inline-flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    {STOCK_SWATCHES.map((swatch) => (
                      <span
                        key={swatch.id}
                        title={swatch.names[locale]}
                        style={{ backgroundColor: swatch.hex }}
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                      />
                    ))}
                  </span>
                  <span className="text-[0.8125rem] text-[var(--accent-text)] font-medium">
                    {textileCopy.pantoneSuffix}
                  </span>
                </span>
              </div>
            </div>

            {/* Clean Inline Volume Estimator */}
            <div className="mb-9">
              <p className="m-0 mb-3 text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-[var(--text-muted)]">
                {textileCopy.orderEstimator.title}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {textileCopy.orderEstimator.tiers.map((tier) => {
                  const isCurrent = tier.id === activeTier.id
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      aria-pressed={isCurrent}
                      className={`cursor-pointer rounded-[2px] px-3.5 py-2 text-[0.8125rem] transition-colors ${
                        isCurrent
                          ? 'bg-[var(--accent)] text-[var(--accent-fg)] font-medium border border-[var(--accent)]'
                          : 'bg-transparent border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--text)]'
                      }`}
                    >
                      {tier.quantityLabel}
                    </button>
                  )
                })}
              </div>
              <dl className="m-0 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-4">
                <div>
                  <dt className="text-[0.75rem] text-[var(--text-muted)] mb-1">
                    {textileCopy.orderEstimator.sampleLabel}
                  </dt>
                  <dd className="m-0 font-heading font-semibold text-[0.9375rem] text-[var(--text)]">
                    {activeTier.sampleTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.75rem] text-[var(--text-muted)] mb-1">
                    {textileCopy.orderEstimator.bulkLabel}
                  </dt>
                  <dd className="m-0 font-heading font-semibold text-[0.9375rem] text-[var(--text)]">
                    {activeTier.bulkTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.75rem] text-[var(--text-muted)] mb-1">
                    {textileCopy.orderEstimator.dyeingLabel}
                  </dt>
                  <dd className="m-0 font-heading font-semibold text-[0.9375rem] text-[var(--text)]">
                    {activeTier.dyeingNote}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="/request-quote"
                onClick={(e) =>
                  handleNavClick(e, () => onRequestProductQuote(productName))
                }
                className="anim-btn btn-primary tap-target"
              >
                <span>
                  {copy.productsPage.quoteButtonPrefix} {productName}
                </span>
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                onClick={() => setTechSheetRequested(true)}
                className="editorial-link tap-target cursor-pointer bg-transparent border-0 border-b text-[var(--text)]"
              >
                {detailCopy.downloadTechSheet}
              </button>
            </div>

            {techSheetRequested && (
              <p
                role="status"
                className="m-0 mt-3 text-[0.875rem] text-[var(--accent-text)]"
              >
                {detailCopy.techSheetNotice}
              </p>
            )}

            <p className="m-0 mt-4 text-[0.875rem] text-[var(--text-muted)]">
              {detailCopy.replyNote}
            </p>
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1320px] mx-auto box-border px-5 sm:px-10 pb-20 sm:pb-28">
          <Reveal>
            <h2 className="m-0 mb-3 font-heading font-bold text-[clamp(1.75rem,1.25rem+1.8vw,2.5rem)] tracking-[-0.02em]">
              {detailCopy.sizeChartTitle}
            </h2>
            <p className="m-0 mb-8 text-[var(--text-muted)]">
              {detailCopy.sizeChartSubtitle}
            </p>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="border-t border-b border-[var(--border)] overflow-x-auto">
              <table className="w-full border-collapse min-w-[520px]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-4 text-left text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-[var(--text-muted)]"
                    >
                      {detailCopy.sizeColumnLabel}
                    </th>
                    {measurementCols.map((col) => (
                      <th
                        key={col.header}
                        scope="col"
                        className="px-4 py-4 text-left text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-[var(--text-muted)]"
                      >
                        {col.header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_ROWS.map((size) => (
                    <tr key={size}>
                      <th
                        scope="row"
                        className="px-4 py-3.5 border-t border-[var(--border)] text-[0.9375rem] text-[var(--text)] font-semibold text-left"
                      >
                        {size}
                      </th>
                      {measurementCols.map((col) => (
                        <td
                          key={`${size}-${col.header}`}
                          className="px-4 py-3.5 border-t border-[var(--border)] text-[var(--text-muted)] text-[0.9375rem]"
                        >
                          {col.placeholder}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>
      </SparkleSection>

      <SparkleSection placement="top-right-filled">
        <section className="max-w-[1320px] mx-auto box-border px-5 sm:px-10 pb-20 sm:pb-28">
          <Reveal>
            <h2 className="m-0 mb-10 font-heading font-bold text-[clamp(1.75rem,1.25rem+1.8vw,2.5rem)] tracking-[-0.02em]">
              {detailCopy.makeItYoursTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {detailCopy.makeItYoursCards.map((card, idx) => (
              <Reveal key={card.number} delayMs={idx * 70}>
                <div className="border-t border-[var(--border)] pt-6">
                  <p className="m-0 mb-4 font-heading font-semibold text-[0.875rem] text-[var(--accent-text)] tabular-nums">
                    {card.number}
                  </p>
                  <h3 className="m-0 mb-2 font-heading font-semibold text-[1.25rem]">
                    {card.title}
                  </h3>
                  <p className="m-0 text-[var(--text-muted)] leading-[1.65]">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-left-outline">
        <section className="max-w-[1320px] mx-auto box-border px-5 sm:px-10 pb-20 sm:pb-28">
          <Reveal>
            <h2 className="m-0 mb-8 font-heading font-bold text-[clamp(1.75rem,1.25rem+1.8vw,2.5rem)] tracking-[-0.02em]">
              {detailCopy.otherProductsTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherProducts.map((other, idx) => {
              const otherName = copy.productsPage.productNames[other.id]
              return (
                <Reveal key={other.id} delayMs={idx * 70}>
                  <a
                    href={`/products/${other.id}`}
                    onClick={(e) =>
                      handleNavClick(e, () => onOpenProduct(other.id))
                    }
                    className="group relative isolate block aspect-[4/3] overflow-hidden bg-[#141413] text-[#FAF7F3] after:pointer-events-none after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--bg)] after:z-20"
                  >
                    <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                      <img
                        src={other.image}
                        alt={otherName}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center block"
                      />
                      <div
                        aria-hidden="true"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(15, 14, 13, 0.84) 0%, rgba(15, 14, 13, 0.08) 55%)',
                        }}
                        className="pointer-events-none absolute inset-0"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="m-0 font-heading font-bold text-[1.375rem] text-[#FAF7F3]">
                        {otherName}
                      </p>
                    </div>
                  </a>
                </Reveal>
              )
            })}
          </div>
        </section>
      </SparkleSection>

      <CtaBanner
        title={detailCopy.ctaTitleTemplate.replace('{product}', productName)}
        buttonLabel={copy.common.requestQuote}
        href="/request-quote"
        onAction={() => onRequestProductQuote(productName)}
      />
    </>
  )
}
