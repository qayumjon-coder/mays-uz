import { useRef, useState, type FormEvent } from 'react'
import { SparkleSection } from '../components/SparkleSection'
import { CONTACT_INFO } from '../data/siteContent'

type FieldKey = 'name' | 'email' | 'message'

interface FormValues {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<FieldKey, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(key: FieldKey, value: string): string | undefined {
  const trimmed = value.trim()
  if (key === 'name' && !trimmed) {
    return 'Please enter your name.'
  }
  if (key === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.'
  }
  if (key === 'message' && !trimmed) {
    return 'Please enter your products, quantities, or timeline.'
  }
  return undefined
}

export function ContactPage() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  })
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
    const message = validateField(key, values[key])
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
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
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
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-14 box-border">
          <p className="hero-enter m-0 mb-4 text-[14px] text-[var(--accent-text)] font-medium">
            Contact us
          </p>
          <h1 className="hero-enter hero-delay-1 m-0 mb-5 font-heading font-extrabold text-[clamp(34px,4.5vw,56px)] leading-[1.1] tracking-[-0.02em]">
            Tell us about your next collection
          </h1>
          <p className="hero-enter hero-delay-2 m-0 text-[18px] text-[var(--text-muted)] max-w-[640px]">
            Send your specifications and quantities, and we will reply with a
            quote.
          </p>
        </section>
      </SparkleSection>

      <SparkleSection placement="bottom-right-outline">
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-[88px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6 box-border">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Request a quote"
            className="hero-enter hero-delay-2 anim-card bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-8"
          >
            <div className="mb-4">
              <label
                htmlFor="name"
                className="block m-0 mb-1.5 text-[14px] text-[var(--text-muted)]"
              >
                Name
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
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'name-error' : undefined}
                placeholder="Your name"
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
                Email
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
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="name@company.com"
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
                Message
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
                aria-invalid={errors.message ? 'true' : undefined}
                aria-describedby={errors.message ? 'msg-error' : undefined}
                placeholder="Products, quantities, timeline"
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
              Send request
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
              {submitted
                ? 'Request received. Our team will reply with a quote shortly.'
                : ''}
            </div>
          </form>

          <div className="hero-enter hero-delay-3 anim-card bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-8">
            <h2 className="m-0 mb-5 font-heading font-semibold text-[20px]">
              Mays Textile
            </h2>
            <p className="m-0 mb-4 text-[var(--text-muted)]">
              Address
              <br />
              <span className="text-[var(--text)]">{CONTACT_INFO.address}</span>
            </p>
            <p className="m-0 mb-4 text-[var(--text-muted)]">
              Email
              <br />
              <span className="text-[var(--text)]">{CONTACT_INFO.email}</span>
            </p>
            <p className="m-0 text-[var(--text-muted)]">
              Phone
              <br />
              <span className="text-[var(--text)]">{CONTACT_INFO.phone}</span>
            </p>
          </div>
        </section>
      </SparkleSection>
    </>
  )
}
