import { useRef, useState, type FormEvent } from 'react'
import { MaysLogo } from '../components/MaysLogo'
import { Reveal } from '../components/Reveal'
import { SparkleSection } from '../components/SparkleSection'
import { useLocale } from '../context/useLocale'
import { CONTACT_INFO, type SiteCopy } from '../data/siteContent'

type FieldKey = 'name' | 'email' | 'message'

interface FormValues {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<FieldKey, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(
  key: FieldKey,
  value: string,
  errorsCopy: SiteCopy['contactPage']['errors']
): string | undefined {
  const trimmed = value.trim()
  if (key === 'name' && !trimmed) {
    return errorsCopy.nameRequired
  }
  if (key === 'email') {
    if (!trimmed) return errorsCopy.emailRequired
    if (!EMAIL_PATTERN.test(trimmed)) return errorsCopy.emailInvalid
  }
  if (key === 'message' && !trimmed) {
    return errorsCopy.messageRequired
  }
  return undefined
}

interface ContactPageProps {
  prefillProduct?: string | null
}

export function ContactPage({ prefillProduct = null }: ContactPageProps) {
  const { copy } = useLocale()
  const [values, setValues] = useState<FormValues>(() => ({
    name: '',
    email: '',
    message: prefillProduct
      ? copy.contactPage.quotePrefill.replace('{product}', prefillProduct)
      : '',
  }))
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  function handleChange(key: FieldKey, nextValue: string) {
    setValues((prev) => ({ ...prev, [key]: nextValue }))
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
    if (submitted) setSubmitted(false)
  }

  function handleBlur(key: FieldKey) {
    if (!values[key].trim() && !errors[key]) return
    const message = validateField(key, values[key], copy.contactPage.errors)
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

    const nextErrors: FormErrors = {
      name: validateField('name', values.name, copy.contactPage.errors),
      email: validateField('email', values.email, copy.contactPage.errors),
      message: validateField(
        'message',
        values.message,
        copy.contactPage.errors
      ),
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
    if (nextErrors.message) {
      messageRef.current?.focus()
      return
    }

    setSubmitted(true)
    setValues({ name: '', email: '', message: '' })
  }

  return (
    <>
      <SparkleSection placement="top-left-filled">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 sm:pt-16 pb-12 sm:pb-14 box-border">
          <p className="hero-enter m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
            {copy.contactPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-extrabold text-[clamp(34px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em]">
            {copy.contactPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[18px] text-[var(--text-muted)] max-w-[640px]">
            {copy.contactPage.subtitle}
          </p>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-16 sm:pb-[88px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6 box-border">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label={copy.contactPage.formHeading}
            className="hero-enter hero-delay-2 anim-card bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-6 sm:p-8"
          >
            <div className="mb-4">
              <label
                htmlFor="name"
                className="block m-0 mb-1.5 text-[14px] text-[var(--text-muted)]"
              >
                {copy.contactPage.nameLabel}
              </label>
              <input
                ref={nameRef}
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
                placeholder={copy.contactPage.namePlaceholder}
                className="field-input w-full box-border bg-[var(--bg)] border border-[var(--border-strong)] rounded-[12px] px-[14px] py-3 text-[var(--text)] placeholder:text-[var(--text-muted)]/60 font-[inherit] transition-colors focus:border-[var(--accent)]"
              />
              {errors.name && (
                <p
                  id="name-error"
                  className="m-0 mt-1.5 text-[13px] text-[var(--danger)]"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="email"
                className="block m-0 mb-1.5 text-[14px] text-[var(--text-muted)]"
              >
                {copy.contactPage.emailLabel}
              </label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                required
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder={copy.contactPage.emailPlaceholder}
                className="field-input w-full box-border bg-[var(--bg)] border border-[var(--border-strong)] rounded-[12px] px-[14px] py-3 text-[var(--text)] placeholder:text-[var(--text-muted)]/60 font-[inherit] transition-colors focus:border-[var(--accent)]"
              />
              {errors.email && (
                <p
                  id="email-error"
                  className="m-0 mt-1.5 text-[13px] text-[var(--danger)]"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor="msg"
                className="block m-0 mb-1.5 text-[14px] text-[var(--text-muted)]"
              >
                {copy.contactPage.messageLabel}
              </label>
              <textarea
                ref={messageRef}
                id="msg"
                name="message"
                rows={5}
                required
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                onBlur={() => handleBlur('message')}
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'msg-error' : undefined}
                placeholder={copy.contactPage.messagePlaceholder}
                className="field-input w-full box-border bg-[var(--bg)] border border-[var(--border-strong)] rounded-[12px] px-[14px] py-3 text-[var(--text)] placeholder:text-[var(--text-muted)]/60 font-[inherit] resize-y transition-colors focus:border-[var(--accent)]"
              />
              {errors.message && (
                <p
                  id="msg-error"
                  className="m-0 mt-1.5 text-[13px] text-[var(--danger)]"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="anim-btn tap-target bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white border-0 font-[inherit] font-medium px-6 py-[14px] rounded-[12px] cursor-pointer"
            >
              {copy.contactPage.submit}
            </button>

            <div
              role="status"
              aria-live="polite"
              className={
                submitted
                  ? 'mt-4 rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-[14px] text-[var(--text)]'
                  : 'visually-hidden'
              }
            >
              {submitted ? (
                <>
                  <p className="m-0 mb-1 font-heading font-semibold text-[15px]">
                    {copy.contactPage.sentTitle}
                  </p>
                  <p className="m-0 text-[var(--text-muted)]">
                    {copy.contactPage.sentText} {CONTACT_INFO.email}
                  </p>
                </>
              ) : (
                ''
              )}
            </div>
          </form>

          <div className="hero-enter hero-delay-3 anim-card bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-6 sm:p-8">
            <h2 className="m-0 mb-5 text-[var(--text)]">
              <MaysLogo className="h-10 w-auto block" title="Mays Textile" />
            </h2>
            <p className="m-0 mb-4 text-[var(--text-muted)]">
              {copy.contactPage.addressLabel}
              <br />
              <span className="text-[var(--text)]">{CONTACT_INFO.address}</span>
            </p>
            <p className="m-0 mb-4 text-[var(--text-muted)]">
              {copy.contactPage.emailFieldLabel}
              <br />
              <span className="text-[var(--text)]">{CONTACT_INFO.email}</span>
            </p>
            <p className="m-0 text-[var(--text-muted)]">
              {copy.contactPage.phoneLabel}
              <br />
              <span className="text-[var(--text)]">{CONTACT_INFO.phone}</span>
            </p>
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="top-right-filled">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4 box-border">
          <Reveal>
            <div className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-7">
              <h2 className="m-0 mb-3 font-heading font-semibold text-[20px]">
                {copy.contactPage.workingHoursTitle}
              </h2>
              <p className="m-0 text-[var(--text-muted)]">
                {copy.contactPage.workingHoursLine1}
                <br />
                {copy.contactPage.workingHoursLine2}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={65}>
            <div className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-7">
              <h2 className="m-0 mb-3 font-heading font-semibold text-[20px]">
                {copy.contactPage.messageUsTitle}
              </h2>
              <div className="flex flex-wrap gap-2">
                <a
                  href="#telegram"
                  className="anim-btn tap-target inline-block border border-[var(--border-strong)] hover:border-[var(--accent)] text-[var(--text)] font-medium px-4 py-2.5 rounded-[12px] transition-colors"
                >
                  Telegram
                </a>
                <a
                  href="#whatsapp"
                  className="anim-btn tap-target inline-block border border-[var(--border-strong)] hover:border-[var(--accent)] text-[var(--text)] font-medium px-4 py-2.5 rounded-[12px] transition-colors"
                >
                  {copy.contactPage.whatsappLabel}
                </a>
              </div>
              <p className="m-0 mt-3 text-[14px] text-[var(--text-muted)]">
                {copy.contactPage.replyTime}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={130}>
            <div className="anim-card h-full bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-7">
              <h2 className="m-0 mb-3 font-heading font-semibold text-[20px]">
                {copy.contactPage.visitUsTitle}
              </h2>
              <p className="m-0 text-[var(--text-muted)]">
                {copy.contactPage.visitAddress}
                <br />
                {copy.contactPage.visitCity}
              </p>
            </div>
          </Reveal>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-left-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-[72px] box-border">
          <Reveal>
            <div
              data-picture-slot=""
              className="w-full aspect-[16/8] sm:aspect-[16/6] bg-[var(--bg-band)] border border-[var(--border)] rounded-[24px] sm:rounded-[28px] flex items-center justify-center text-[var(--text-muted)] text-[14px]"
            >
              {copy.contactPage.mapLabel}
            </div>
          </Reveal>
        </section>
      </SparkleSection>
    </>
  )
}
