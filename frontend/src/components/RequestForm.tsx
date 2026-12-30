import { useId, useState, type FormEvent } from 'react'
import { submitRequest } from '../api'
import { useI18n, type Dict } from '../i18n'

const LIMITS = { name: 80, contact: 100, comment: 1000 }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+?[\d\s()-]{7,20}$/
const TELEGRAM = /^@?[a-zA-Z0-9_]{5,32}$/

/** Phone, email or Telegram username. Deliberately loose: a real person should never get stuck here. */
export function isValidContact(value: string) {
  const v = value.trim()
  const digits = v.replace(/\D/g, '').length
  return EMAIL.test(v) || (PHONE.test(v) && digits >= 7) || TELEGRAM.test(v)
}

interface Fields {
  name: string
  contact: string
  comment: string
}
type Errors = Partial<Record<keyof Fields, string>>

function validate(fields: Fields, t: Dict): Errors {
  const errors: Errors = {}
  const name = fields.name.trim()
  if (!name) errors.name = t.request.nameError
  else if (name.length > LIMITS.name) errors.name = t.request.tooLong(LIMITS.name)

  if (!isValidContact(fields.contact)) errors.contact = t.request.contactError
  else if (fields.contact.trim().length > LIMITS.contact) errors.contact = t.request.tooLong(LIMITS.contact)

  if (fields.comment.length > LIMITS.comment) errors.comment = t.request.tooLong(LIMITS.comment)
  return errors
}

type Status = 'editing' | 'sending' | 'sent' | 'failed'

export function RequestForm({ tourIds }: { tourIds: string[] }) {
  const { lang, t } = useI18n()
  const id = useId()
  const [fields, setFields] = useState<Fields>({ name: '', contact: '', comment: '' })
  const [status, setStatus] = useState<Status>('editing')
  // Errors appear after the first submit attempt, then update as the client types.
  const [submitted, setSubmitted] = useState(false)
  const errors = submitted ? validate(fields, t) : {}

  const set = (key: keyof Fields) => (value: string) => setFields((f) => ({ ...f, [key]: value }))

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    const found = validate(fields, t)
    if (Object.keys(found).length > 0) {
      // Move focus to the first invalid field, as screen reader users expect.
      const first = Object.keys(found)[0]
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      await submitRequest({
        name: fields.name.trim(),
        contact: fields.contact.trim(),
        comment: fields.comment.trim(),
        tourIds,
        lang,
      })
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <section className="request request--sent" role="status" data-testid="request-sent">
        <h2 className="request__title">{t.request.sentTitle}</h2>
        <p>{t.request.sentText(fields.name.trim())}</p>
        <button
          type="button"
          className="button button--small button--outline"
          onClick={() => {
            setStatus('editing')
            setSubmitted(false)
          }}
        >
          {t.request.again}
        </button>
      </section>
    )
  }

  return (
    <section className="request" aria-labelledby={`${id}-title`}>
      <h2 className="request__title" id={`${id}-title`}>
        {t.request.title}
      </h2>
      <p className="request__intro">{t.request.intro}</p>

      <form className="form" onSubmit={onSubmit} noValidate>
        <Field
          id={`${id}-name`}
          label={t.request.name}
          value={fields.name}
          onChange={set('name')}
          error={errors.name}
          autoComplete="name"
        />
        <Field
          id={`${id}-contact`}
          label={t.request.contact}
          hint={t.request.contactHint}
          value={fields.contact}
          onChange={set('contact')}
          error={errors.contact}
          autoComplete="tel"
        />
        <Field
          id={`${id}-comment`}
          label={`${t.request.comment} (${t.request.optional})`}
          hint={t.request.commentHint}
          value={fields.comment}
          onChange={set('comment')}
          error={errors.comment}
          multiline
        />

        {status === 'failed' && (
          <p className="form__error" role="alert">
            {t.request.failed}
          </p>
        )}

        <button type="submit" className="button button--wide" disabled={status === 'sending'}>
          {status === 'sending' ? t.request.sending : t.request.submit}
        </button>
      </form>
    </section>
  )
}

interface FieldProps {
  id: string
  label: string
  hint?: string
  value: string
  onChange: (value: string) => void
  error?: string
  autoComplete?: string
  multiline?: boolean
}

function Field({ id, label, hint, value, onChange, error, autoComplete, multiline }: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    value,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: `form__input${error ? ' form__input--invalid' : ''}`,
  }

  return (
    <div className="form__field">
      <label htmlFor={id} className="form__label">
        {label}
      </label>
      {hint && (
        <span id={`${id}-hint`} className="form__hint">
          {hint}
        </span>
      )}
      {multiline ? (
        <textarea {...common} rows={4} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...common} type="text" autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && (
        <span id={`${id}-error`} className="form__error">
          {error}
        </span>
      )}
    </div>
  )
}
