import { useRef, useState, type DragEvent, type FormEvent } from 'react'
import { CustomSelect } from '../components/CustomSelect'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import {
  CONTACT_INFO,
  PRODUCT_CATALOG,
  type SiteCopy,
} from '../data/siteContent'

type RequiredFieldKey = 'name' | 'email' | 'consent'

interface QuoteFormValues {
  name: string
  company: string
  email: string
  phone: string
  country: string
  product: string
  quantity: string
  serviceIndex: number
  fabric: string
  deliveryDate: string
  techPackName: string
  notes: string
  consent: boolean
}

type QuoteErrors = Partial<Record<RequiredFieldKey, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function resolveInitialProduct(
  prefillProduct: string | null,
  productNames: Record<string, string>,
  fallback: string
): string {
  if (!prefillProduct) return fallback
  const byId = PRODUCT_CATALOG.find((item) => item.id === prefillProduct)
  if (byId) return productNames[byId.id] ?? fallback
  const matched = Object.values(productNames).find(
    (label) => label.toLowerCase() === prefillProduct.toLowerCase()
  )
  return matched ?? fallback
}

function validateField(
  key: RequiredFieldKey,
  values: QuoteFormValues,
  errorsCopy: SiteCopy['quoteRequestPage']['errors']
): string | undefined {
  if (key === 'name' && !values.name.trim()) {
    return errorsCopy.nameRequired
  }
  if (key === 'email') {
    const trimmed = values.email.trim()
    if (!trimmed) return errorsCopy.emailRequired
    if (!EMAIL_PATTERN.test(trimmed)) return errorsCopy.emailInvalid
  }
  if (key === 'consent' && !values.consent) {
    return errorsCopy.consentRequired
  }
  return undefined
}

interface QuoteRequestPageProps {
  prefillProduct?: string | null
}

const INPUT_CLASS =
  'field-input w-full box-border bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--border-strong)] rounded-[6px] px-3.5 py-3 text-[var(--text)] placeholder:text-[var(--text-muted)]/60 font-[inherit] text-[1rem] transition-colors focus:border-[var(--warm)]'

export function QuoteRequestPage({
  prefillProduct = null,
}: QuoteRequestPageProps) {
  const { copy } = useLocale()
  const quoteCopy = copy.quoteRequestPage
  const productOptions = [
    ...PRODUCT_CATALOG.map((item) => copy.productsPage.productNames[item.id]),
    quoteCopy.otherProductOption,
  ]

  const [values, setValues] = useState<QuoteFormValues>(() => ({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    product: resolveInitialProduct(
      prefillProduct,
      copy.productsPage.productNames,
      copy.productsPage.productNames[PRODUCT_CATALOG[0].id]
    ),
    quantity: '',
    serviceIndex: 0,
    fabric: '',
    deliveryDate: '',
    techPackName: '',
    notes: '',
    consent: false,
  }))
  const [errors, setErrors] = useState<QuoteErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [isDraggingFile, setIsDraggingFile] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const consentRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function clearError(key: RequiredFieldKey) {
    if (!errors[key]) return
    setErrors((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function handleBlur(key: 'name' | 'email') {
    if (!values[key].trim() && !errors[key]) return
    const message = validateField(key, values, quoteCopy.errors)
    setErrors((prev) => {
      const next = { ...prev }
      if (message) {
        next[key] = message
      } else {
        delete next[key]
      }
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: QuoteErrors = {
      name: validateField('name', values, quoteCopy.errors),
      email: validateField('email', values, quoteCopy.errors),
      consent: validateField('consent', values, quoteCopy.errors),
    }

    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (nextErrors.consent) {
      consentRef.current?.focus()
      return
    }

    setSubmitted(true)
    setValues((prev) => ({
      ...prev,
      name: '',
      company: '',
      email: '',
      phone: '',
      country: '',
      quantity: '',
      fabric: '',
      deliveryDate: '',
      techPackName: '',
      notes: '',
      consent: false,
    }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  function handleDropFile(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsDraggingFile(false)
    const dropped = event.dataTransfer.files?.[0]
    if (!dropped) return
    setValues((prev) => ({ ...prev, techPackName: dropped.name }))
  }

  return (
    <>
      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1360px] mx-auto box-border px-5 sm:px-10 pt-16 sm:pt-20 pb-10 sm:pb-12">
          <p className="hero-enter eyebrow-label m-0 mb-4">
            {quoteCopy.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-bold text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.04] tracking-[-0.03em] max-w-[860px]">
            {quoteCopy.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[1.0625rem] sm:text-[1.125rem] text-[var(--text-muted)] max-w-[60ch]">
            {quoteCopy.subtitle}
          </p>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1360px] mx-auto box-border px-5 sm:px-10 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label={quoteCopy.eyebrow}
            className="hero-enter hero-delay-2 lg:col-span-8 min-w-0 w-full bg-[var(--surface)] border border-[var(--border)] p-7 sm:p-10 flex flex-col gap-6 box-border"
          >
            <h2 className="m-0 font-heading font-semibold text-[1.25rem]">
              01 / {quoteCopy.aboutYouTitle}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="qn"
                  className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
                >
                  {quoteCopy.nameLabel}{' '}
                  <span aria-hidden="true" className="text-[var(--accent-text)]">
                    *
                  </span>
                </label>
                <input
                  ref={nameRef}
                  id="qn"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, name: e.target.value }))
                    clearError('name')
                    if (submitted) setSubmitted(false)
                  }}
                  onBlur={() => handleBlur('name')}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'qn-error' : undefined}
                  className={INPUT_CLASS}
                />
                {errors.name && (
                  <p
                    id="qn-error"
                    className="m-0 mt-1.5 text-[0.8125rem] text-[var(--danger)]"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="qc"
                  className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
                >
                  {quoteCopy.companyLabel}
                </label>
                <input
                  id="qc"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={values.company}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, company: e.target.value }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="qe"
                  className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
                >
                  {quoteCopy.workEmailLabel}{' '}
                  <span aria-hidden="true" className="text-[var(--accent-text)]">
                    *
                  </span>
                </label>
                <input
                  ref={emailRef}
                  id="qe"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  placeholder={quoteCopy.workEmailPlaceholder}
                  value={values.email}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, email: e.target.value }))
                    clearError('email')
                    if (submitted) setSubmitted(false)
                  }}
                  onBlur={() => handleBlur('email')}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'qe-error' : undefined}
                  className={INPUT_CLASS}
                />
                {errors.email && (
                  <p
                    id="qe-error"
                    className="m-0 mt-1.5 text-[0.8125rem] text-[var(--danger)]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="qp"
                  className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
                >
                  {quoteCopy.phoneLabel}
                </label>
                <input
                  id="qp"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={values.phone}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="qk"
                className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
              >
                {quoteCopy.countryLabel}
              </label>
              <input
                id="qk"
                name="country"
                type="text"
                autoComplete="country-name"
                value={values.country}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, country: e.target.value }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="h-[1px] bg-[var(--border)] my-1" />

            <h2 className="m-0 font-heading font-semibold text-[1.25rem]">
              02 / {quoteCopy.yourOrderTitle}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="product"
                  className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
                >
                  {quoteCopy.productLabel}
                </label>
                <CustomSelect
                  id="product"
                  name="product"
                  value={values.product}
                  options={productOptions}
                  onChange={(nextValue) =>
                    setValues((prev) => ({ ...prev, product: nextValue }))
                  }
                />
              </div>

              <div>
                <label
                  htmlFor="qq"
                  className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
                >
                  {quoteCopy.quantityLabel}
                </label>
                <input
                  id="qq"
                  name="quantity"
                  type="number"
                  min={1}
                  inputMode="numeric"
                  placeholder={quoteCopy.quantityPlaceholder}
                  value={values.quantity}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, quantity: e.target.value }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <fieldset className="border-0 m-0 p-0">
              <legend className="block m-0 mb-2.5 p-0 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]">
                {quoteCopy.serviceLabel}
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {quoteCopy.serviceOptions.map((option, idx) => {
                  const isSelected = values.serviceIndex === idx
                  return (
                    <label
                      key={option}
                      className={`tap-target cursor-pointer flex items-center gap-2.5 border rounded-[6px] px-4 py-2.5 text-[0.9375rem] transition-colors ${
                        isSelected
                          ? 'border-[color-mix(in_oklab,var(--warm)_55%,var(--border))] bg-[color-mix(in_oklab,var(--warm)_7%,var(--bg))] text-[var(--text)] font-medium'
                          : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        checked={isSelected}
                        onChange={() =>
                          setValues((prev) => ({ ...prev, serviceIndex: idx }))
                        }
                        className="peer sr-control"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-[16px] h-[16px] rounded-full border flex items-center justify-center flex-none transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[color-mix(in_oklab,var(--warm)_35%,transparent)] ${
                          isSelected
                            ? 'border-[var(--warm)] bg-[var(--warm)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg)]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full bg-white transition-transform ${
                            isSelected ? 'scale-100' : 'scale-0'
                          }`}
                        />
                      </span>
                      <span>{option}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="qf"
                  className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
                >
                  {quoteCopy.fabricLabel}
                </label>
                <input
                  id="qf"
                  name="fabric"
                  type="text"
                  value={values.fabric}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, fabric: e.target.value }))
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="qd"
                  className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
                >
                  {quoteCopy.deliveryDateLabel}
                </label>
                <input
                  id="qd"
                  name="deliveryDate"
                  type="date"
                  value={values.deliveryDate}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      deliveryDate: e.target.value,
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                onDragOver={(e) => {
                  e.preventDefault()
                  setIsDraggingFile(true)
                }}
                onDragLeave={() => setIsDraggingFile(false)}
                onDrop={handleDropFile}
                className={`cursor-pointer flex flex-col items-center gap-2 border border-dashed rounded-[6px] p-8 text-center text-[var(--text-muted)] text-[0.9375rem] transition-colors focus-within:border-[var(--warm)] ${
                  isDraggingFile
                    ? 'border-[var(--warm)] bg-[var(--bg-band)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg)]/55 hover:border-[var(--warm)]/60'
                }`}
              >
                <span className="w-10 h-10 bg-[var(--bg-band)] border border-[var(--border)] flex items-center justify-center text-[var(--accent-text)]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="square"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </span>
                <span className="text-[var(--text)] font-medium">
                  {quoteCopy.techPackTitle}
                </span>
                <span className="text-[0.875rem]">{quoteCopy.techPackHint}</span>
                <span className="mt-1 inline-flex items-center gap-2 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[0.8125rem] uppercase tracking-[0.08em] font-medium text-[var(--text)]">
                  {quoteCopy.techPackChooseFile}
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  name="techPack"
                  accept=".pdf,.ai,.png,.jpg,.jpeg"
                  onChange={(e) => {
                    const fileName = e.target.files?.[0]?.name ?? ''
                    setValues((prev) => ({ ...prev, techPackName: fileName }))
                  }}
                  className="sr-control"
                />
              </label>

              {values.techPackName && (
                <div className="flex items-center justify-between gap-3 rounded-[6px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[0.875rem]">
                  <span className="truncate text-[var(--accent-text)] font-medium">
                    {quoteCopy.techPackSelectedPrefix} {values.techPackName}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setValues((prev) => ({ ...prev, techPackName: '' }))
                      if (fileInputRef.current) {
                        fileInputRef.current.value = ''
                      }
                    }}
                    className="cursor-pointer bg-transparent border-0 text-[0.8125rem] text-[var(--text-muted)] hover:text-[var(--text)] p-1 font-[inherit]"
                  >
                    {quoteCopy.techPackClearFile}
                  </button>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-msg"
                className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
              >
                {quoteCopy.notesLabel}
              </label>
              <textarea
                id="quote-msg"
                name="notes"
                rows={5}
                placeholder={quoteCopy.notesPlaceholder}
                value={values.notes}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, notes: e.target.value }))
                }
                className={`${INPUT_CLASS} resize-y`}
              />
            </div>

            <div>
              <label className="cursor-pointer inline-flex gap-3 items-start text-[0.875rem] text-[var(--text-muted)]">
                <input
                  ref={consentRef}
                  type="checkbox"
                  name="consent"
                  checked={values.consent}
                  onChange={(e) => {
                    setValues((prev) => ({
                      ...prev,
                      consent: e.target.checked,
                    }))
                    clearError('consent')
                  }}
                  aria-invalid={errors.consent ? 'true' : 'false'}
                  aria-describedby={errors.consent ? 'consent-error' : undefined}
                  className="peer sr-control"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-5 h-5 rounded-[4px] border flex items-center justify-center flex-none transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[color-mix(in_oklab,var(--warm)_35%,transparent)] ${
                    values.consent
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-fg)]'
                      : errors.consent
                        ? 'bg-[var(--bg)] border-[var(--danger)] text-transparent'
                        : 'bg-[var(--bg)] border-[var(--border-strong)] text-transparent'
                  }`}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                <span>{quoteCopy.consentLabel}</span>
              </label>
              {errors.consent && (
                <p
                  id="consent-error"
                  className="m-0 mt-1.5 text-[0.8125rem] text-[var(--danger)]"
                >
                  {errors.consent}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-5 items-center pt-2">
              <button
                type="submit"
                className="anim-btn btn-primary tap-target uppercase tracking-[0.08em]"
              >
                {quoteCopy.submitLabel}
              </button>
              <span className="text-[0.875rem] text-[var(--text-muted)]">
                {quoteCopy.replyNote}
              </span>
            </div>

            <div
              role="status"
              aria-live="polite"
              className={
                submitted
                  ? 'border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-[0.875rem] text-[var(--text)]'
                  : 'visually-hidden'
              }
            >
              {submitted ? (
                <>
                  <p className="m-0 mb-1 font-heading font-semibold text-[0.9375rem]">
                    {quoteCopy.sentTitle}
                  </p>
                  <p className="m-0 text-[var(--text-muted)]">
                    {quoteCopy.sentText} {CONTACT_INFO.email}
                  </p>
                </>
              ) : (
                ''
              )}
            </div>
          </form>

          <aside className="hero-enter hero-delay-3 lg:col-span-4 min-w-0 w-full flex flex-col gap-6 lg:sticky lg:top-[96px]">
            <div className="bg-[var(--surface)] border border-[var(--border)] p-7 sm:p-8 flex flex-col gap-5 box-border">
              <h2 className="m-0 font-heading font-semibold text-[1.25rem]">
                {quoteCopy.nextStepsTitle}
              </h2>
              <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {quoteCopy.nextSteps.map((step) => (
                  <div key={step.number} className="flex gap-4 py-4 last:pb-0">
                    <span className="font-heading font-semibold text-[0.875rem] text-[var(--accent-text)] flex-none tabular-nums">
                      {step.number}
                    </span>
                    <div>
                      <p className="m-0 mb-1 font-heading font-semibold text-[0.9375rem]">
                        {step.title}
                      </p>
                      <p className="m-0 text-[0.875rem] text-[var(--text-muted)] leading-[1.55]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[var(--surface)] border border-[var(--border)] p-7 sm:p-8 box-border">
              <h2 className="m-0 mb-4 font-heading font-semibold text-[1.25rem]">
                {quoteCopy.preferToTalkTitle}
              </h2>
              <p className="m-0 mb-2 text-[0.9375rem] text-[var(--text-muted)]">
                {quoteCopy.telegramPrefix} [TELEGRAM]
              </p>
              <p className="m-0 mb-2 text-[0.9375rem] text-[var(--text-muted)]">
                {quoteCopy.phonePrefix} {CONTACT_INFO.phone}
              </p>
              <p className="m-0 text-[0.9375rem] text-[var(--text-muted)]">
                {quoteCopy.emailPrefix} {CONTACT_INFO.email}
              </p>
            </div>
          </aside>
        </section>
      </SparkleSection>
    </>
  )
}
