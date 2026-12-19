import { useState, type MouseEvent } from 'react'
import { CtaBanner } from '../components/CtaBanner'
import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import {
  PRODUCT_CATALOG,
  type ProductCategoryKey,
} from '../data/siteContent'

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
  const { copy } = useLocale()
  const [selectedPhoto, setSelectedPhoto] = useState(0)
  const [techSheetRequested, setTechSheetRequested] = useState(false)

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
    { label: copy.productsPage.specLabels.colors, value: product.colors },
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
        className="w-full max-w-[1200px] mx-auto box-border px-5 sm:px-8 pt-6 sm:pt-8 text-[14px] text-[var(--text-muted)]"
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
        / <span className="text-[var(--text)]">{productName}</span>
      </nav>

      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1200px] mx-auto box-border px-5 sm:px-8 pt-6 sm:pt-8 pb-16 sm:pb-[88px] flex flex-wrap gap-8 sm:gap-14 items-start">
          <div className="flex-[1_1_460px] min-w-0 w-full">
            <div className="mb-3">
              <div
                data-picture-slot=""
                className="w-full aspect-[4/5] bg-[var(--bg-band)] border border-[var(--border)] rounded-[24px] sm:rounded-[28px] flex items-center justify-center text-[var(--text-muted)] text-[14px] px-4 text-center"
              >
                {selectedPhoto === 0
                  ? `${productName} ${detailCopy.mainPhotoSuffix}`
                  : `${productName} — ${selectedPhoto + 1}`}
              </div>
            </div>

            <div className="flex gap-3">
              {GALLERY_INDICES.map((idx) => {
                const isActive = selectedPhoto === idx
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhoto(idx)}
                    aria-label={`${productName} ${idx + 1}`}
                    aria-pressed={isActive}
                    className={`flex-1 min-h-[44px] cursor-pointer rounded-[12px] p-0 border-0 bg-transparent transition-[outline-color,opacity] ${
                      isActive
                        ? 'outline-2 outline-[var(--accent)] outline-offset-2'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span
                      data-picture-slot=""
                      className="w-full aspect-square bg-[var(--bg-band)] border border-[var(--border)] rounded-[12px] flex items-center justify-center text-[var(--text-muted)] text-[14px]"
                    >
                      {idx + 1}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex-[1_1_400px] min-w-0 w-full">
            <p className="hero-enter m-0 mb-2 text-[14px] text-[var(--accent-text)] font-medium">
              {categoryLabel}
            </p>
            <h1 className="hero-enter hero-delay-1 m-0 mb-4 font-heading font-extrabold text-[clamp(36px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em]">
              {productName}
            </h1>
            <p className="hero-enter hero-delay-2 m-0 mb-7 text-[18px] text-[var(--text-muted)]">
              {description}
            </p>

            <div className="mb-7">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between gap-3 py-3 border-t border-[var(--border)] text-[15px]"
                >
                  <span className="text-[var(--text-muted)]">{row.label}</span>
                  <span className="text-[var(--text)]">{row.value}</span>
                </div>
              ))}
              <div className="border-t border-[var(--border)]" />
            </div>

            <p className="m-0 mb-3 font-heading font-semibold text-[14px]">
              {detailCopy.customizationTitle}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {detailCopy.customizationTags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[var(--border-strong)] rounded-[12px] px-[14px] py-2 text-[14px]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/request-quote"
                onClick={(e) =>
                  handleNavClick(e, () => onRequestProductQuote(productName))
                }
                className="anim-btn tap-target bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium px-6 py-[14px] rounded-[12px] transition-colors"
              >
                {copy.productsPage.quoteButtonPrefix} {productName}
              </a>
              <button
                type="button"
                onClick={() => setTechSheetRequested(true)}
                className="anim-btn tap-target cursor-pointer bg-transparent border border-[var(--border-strong)] hover:border-[var(--accent)] text-[var(--text)] font-medium px-6 py-[14px] rounded-[12px] transition-colors"
              >
                {detailCopy.downloadTechSheet}
              </button>
            </div>

            {techSheetRequested && (
              <p
                role="status"
                className="m-0 mt-3 text-[14px] text-[var(--accent-text)]"
              >
                {detailCopy.techSheetNotice}
              </p>
            )}

            <p className="m-0 mt-4 text-[14px] text-[var(--text-muted)]">
              {detailCopy.replyNote}
            </p>
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1200px] mx-auto box-border px-5 sm:px-8 pb-16 sm:pb-[88px]">
          <Reveal>
            <h2 className="m-0 mb-3 font-heading font-extrabold text-[30px] sm:text-[36px] tracking-[-0.02em]">
              {detailCopy.sizeChartTitle}
            </h2>
            <p className="m-0 mb-7 text-[var(--text-muted)]">
              {detailCopy.sizeChartSubtitle}
            </p>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[20px] overflow-x-auto">
              <table className="w-full border-collapse min-w-[520px]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="px-5 py-[14px] text-left font-semibold text-[14px] bg-[var(--bg-band)]"
                    >
                      {detailCopy.sizeColumnLabel}
                    </th>
                    {measurementCols.map((col) => (
                      <th
                        key={col.header}
                        scope="col"
                        className="px-5 py-[14px] text-left font-semibold text-[14px] bg-[var(--bg-band)]"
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
                        className="px-5 py-[14px] border-t border-[var(--border)] text-[15px] text-[var(--text)] font-semibold text-left"
                      >
                        {size}
                      </th>
                      {measurementCols.map((col) => (
                        <td
                          key={`${size}-${col.header}`}
                          className="px-5 py-[14px] border-t border-[var(--border)] text-[var(--text-muted)] text-[15px]"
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
        <section className="max-w-[1200px] mx-auto box-border px-5 sm:px-8 pb-16 sm:pb-[88px]">
          <Reveal>
            <h2 className="m-0 mb-7 font-heading font-extrabold text-[30px] sm:text-[36px] tracking-[-0.02em]">
              {detailCopy.makeItYoursTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
            {detailCopy.makeItYoursCards.map((card, idx) => (
              <Reveal key={card.number} delayMs={idx * 70}>
                <div className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-8 box-border">
                  <p className="m-0 mb-8 font-heading font-semibold text-[var(--accent-text)]">
                    {card.number}
                  </p>
                  <h3 className="m-0 mb-[10px] font-heading font-semibold text-[22px]">
                    {card.title}
                  </h3>
                  <p className="m-0 text-[var(--text-muted)]">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-left-outline">
        <section className="max-w-[1200px] mx-auto box-border px-5 sm:px-8 pb-16 sm:pb-[88px]">
          <Reveal>
            <h2 className="m-0 mb-7 font-heading font-extrabold text-[30px] sm:text-[36px] tracking-[-0.02em]">
              {detailCopy.otherProductsTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
            {otherProducts.map((other, idx) => {
              const otherName = copy.productsPage.productNames[other.id]
              const otherCategory = copy.productsPage.categories[other.categoryKey]
              return (
                <Reveal key={other.id} delayMs={idx * 70}>
                  <a
                    href={`/products/${other.id}`}
                    onClick={(e) =>
                      handleNavClick(e, () => onOpenProduct(other.id))
                    }
                    className="anim-card block bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-2 text-[var(--text)]"
                  >
                    <div
                      data-picture-slot=""
                      className="w-full aspect-[4/3] bg-[var(--bg-band)] rounded-[12px] flex items-center justify-center text-[var(--text-muted)] text-[14px]"
                    >
                      {other.photoLabel}
                    </div>
                    <div className="pt-4 px-3 pb-3">
                      <p className="m-0 mb-[2px] text-[13px] text-[var(--accent-text)] font-medium">
                        {otherCategory}
                      </p>
                      <p className="m-0 font-heading font-semibold text-[20px]">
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
