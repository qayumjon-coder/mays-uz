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

const INPUT_CLASS =
  'field-input w-full box-border bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--border-strong)] rounded-[6px] px-3.5 py-3 text-[var(--text)] placeholder:text-[var(--text-muted)]/60 font-[inherit] transition-colors focus:border-[var(--warm)]'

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
        <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-16 sm:pt-20 pb-12 sm:pb-14 box-border">
          <p className="hero-enter eyebrow-label m-0 mb-4">
            {copy.contactPage.eyebrow}
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-bold text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.04] tracking-[-0.03em]">
            {copy.contactPage.title}
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[1.0625rem] sm:text-[1.125rem] text-[var(--text-muted)] max-w-[60ch]">
            {copy.contactPage.subtitle}
          </p>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 box-border">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label={copy.contactPage.formHeading}
            className="hero-enter hero-delay-2 lg:col-span-7 bg-[var(--surface)] border border-[var(--border)] p-7 sm:p-10"
          >
            <div className="mb-5">
              <label
                htmlFor="name"
                className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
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
                className={INPUT_CLASS}
              />
              {errors.name && (
                <p
                  id="name-error"
                  className="m-0 mt-1.5 text-[0.8125rem] text-[var(--danger)]"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div className="mb-5">
              <label
                htmlFor="email"
                className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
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
                className={INPUT_CLASS}
              />
              {errors.email && (
                <p
                  id="email-error"
                  className="m-0 mt-1.5 text-[0.8125rem] text-[var(--danger)]"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div className="mb-7">
              <label
                htmlFor="msg"
                className="block m-0 mb-2 text-[0.75rem] uppercase tracking-[0.1em] font-semibold text-[var(--text-muted)]"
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
                className={`${INPUT_CLASS} resize-y`}
              />
              {errors.message && (
                <p
                  id="msg-error"
                  className="m-0 mt-1.5 text-[0.8125rem] text-[var(--danger)]"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="anim-btn btn-primary tap-target uppercase tracking-[0.08em]"
            >
              {copy.contactPage.submit}
            </button>

            <div
              role="status"
              aria-live="polite"
              className={
                submitted
                  ? 'mt-5 border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-[0.875rem] text-[var(--text)]'
                  : 'visually-hidden'
              }
            >
              {submitted ? (
                <>
                  <p className="m-0 mb-1 font-heading font-semibold text-[0.9375rem]">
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

          <div className="hero-enter hero-delay-3 lg:col-span-5 bg-[var(--surface)] border border-[var(--border)] p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <h2 className="m-0 mb-8 text-[var(--text)]">
                <MaysLogo className="h-9 w-auto block" title="Mays Textile" />
              </h2>
              <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                <div className="py-4">
                  <p className="m-0 mb-1 text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-[var(--accent-text)]">
                    {copy.contactPage.addressLabel}
                  </p>
                  <p className="m-0 text-[var(--text)]">{CONTACT_INFO.address}</p>
                </div>
                <div className="py-4">
                  <p className="m-0 mb-1 text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-[var(--accent-text)]">
                    {copy.contactPage.emailFieldLabel}
                  </p>
                  <p className="m-0 text-[var(--text)]">{CONTACT_INFO.email}</p>
                </div>
                <div className="py-4">
                  <p className="m-0 mb-1 text-[0.75rem] uppercase tracking-[0.12em] font-semibold text-[var(--accent-text)]">
                    {copy.contactPage.phoneLabel}
                  </p>
                  <p className="m-0 text-[var(--text)]">{CONTACT_INFO.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="top-right-filled">
        <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pb-8 box-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--border)] border border-[var(--border)]">
            <Reveal>
              <div className="h-full bg-[var(--surface)] p-8">
                <h2 className="m-0 mb-3 font-heading font-semibold text-[1.25rem]">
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
              <div className="h-full bg-[var(--surface)] p-8">
                <h2 className="m-0 mb-3 font-heading font-semibold text-[1.25rem]">
                  {copy.contactPage.messageUsTitle}
                </h2>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="#telegram"
                    className="anim-btn btn-outline tap-target !min-h-[40px] !py-2 !px-4"
                  >
                    Telegram
                  </a>
                  <a
                    href="#whatsapp"
                    className="anim-btn btn-outline tap-target !min-h-[40px] !py-2 !px-4"
                  >
                    {copy.contactPage.whatsappLabel}
                  </a>
                </div>
                <p className="m-0 mt-3 text-[0.875rem] text-[var(--text-muted)]">
                  {copy.contactPage.replyTime}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={130}>
              <div className="h-full bg-[var(--surface)] p-8">
                <h2 className="m-0 mb-3 font-heading font-semibold text-[1.25rem]">
                  {copy.contactPage.visitUsTitle}
                </h2>
                <p className="m-0 text-[var(--text-muted)]">
                  {copy.contactPage.visitAddress}
                  <br />
                  {copy.contactPage.visitCity}
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-left-outline">
        <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pb-24 box-border">
          <Reveal>
            <div
              data-picture-slot=""
              className="w-full aspect-[16/8] sm:aspect-[21/7] bg-[var(--bg-band)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] text-[0.875rem] uppercase tracking-[0.1em]"
            >
              {copy.contactPage.mapLabel}
            </div>
          </Reveal>
        </section>
      </SparkleSection>
    </>
  )
}
