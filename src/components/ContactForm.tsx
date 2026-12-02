import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from './Button'
import { profile } from '../data/profile'

type Field = 'name' | 'email' | 'message'
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const EMPTY: Values = { name: '', email: '', message: '' }
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!values.email.trim()) errors.email = 'Enter your email so I can reply.'
  else if (!EMAIL_FORMAT.test(values.email.trim())) errors.email = 'That email doesn’t look right. Check for typos.'
  if (!values.message.trim()) errors.message = 'Write a message before sending.'
  return errors
}

const caption = 'font-mono text-sm uppercase [font-stretch:112.5%]'
const box =
  'w-full scroll-mt-24 rounded-none border-[1.5px] border-ink bg-label px-3 py-3 text-base leading-normal text-ink aria-[invalid=true]:border-[2.5px] xl:scroll-mt-10'

// Contact form: sends straight to Formspree from the browser. No backend, no database.
export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [failure, setFailure] = useState('')
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  }

  const update = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    // Clear a field's error as soon as it's fixed, and drop an old success/failure note.
    if (errors[field]) setErrors((e) => ({ ...e, [field]: validate({ ...values, [field]: value })[field] }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return

    const found = validate(values)
    setErrors(found)
    const firstBad = (['name', 'email', 'message'] as const).find((f) => found[f])
    if (firstBad) {
      refs[firstBad].current?.focus()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.currentTarget),
      })
      if (res.ok) {
        setValues(EMPTY)
        setStatus('success')
        return
      }
      const data = await res.json().catch(() => null)
      const detail = data?.errors?.map((x: { message?: string }) => x.message).filter(Boolean).join(' ')
      setFailure(detail || 'The message couldn’t be sent.')
      setStatus('error')
    } catch {
      setFailure('Couldn’t reach the server. Check your connection.')
      setStatus('error')
    }
  }

  const field = (name: Field, label: string, control: ReactNode) => (
    <div className="grid gap-y-2 border-t border-rule px-5 py-4 md:grid-cols-[13rem_1fr] md:gap-x-6 md:px-10">
      <label htmlFor={`contact-${name}`} className={`${caption} md:pt-3`}>
        {label}
      </label>
      <div>
        {control}
        {errors[name] && (
          <p id={`contact-${name}-error`} className="mt-2 text-sm font-semibold">
            {errors[name]}
          </p>
        )}
      </div>
    </div>
  )

  const a11y = (name: Field) => ({
    id: `contact-${name}`,
    name,
    required: true,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Send a message">
      {field(
        'name',
        'Name',
        <input
          {...a11y('name')}
          ref={refs.name}
          type="text"
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          value={values.name}
          onChange={(e) => update('name', e.target.value)}
          className={box}
        />,
      )}
      {field(
        'email',
        'Email',
        <input
          {...a11y('email')}
          ref={refs.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          value={values.email}
          onChange={(e) => update('email', e.target.value)}
          className={box}
        />,
      )}
      {field(
        'message',
        'Message',
        <textarea
          {...a11y('message')}
          ref={refs.message}
          rows={5}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          className={`${box} min-h-32 resize-y`}
        />,
      )}

      {/* Spam trap: hidden from people, bots fill it in and Formspree drops the message. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Leave this empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 border-t border-rule px-5 py-5 md:flex-row md:items-center md:justify-between md:px-10">
        <div role="status" aria-live="polite" className="min-h-6 md:pl-[calc(13rem+1.5rem)]">
          {status === 'success' && (
            <p className="flex flex-wrap items-center gap-3">
              <span className="inline-block -rotate-1 bg-priority px-2.5 py-1 font-mono text-sm font-semibold uppercase shadow-sticker">
                Sent
              </span>
              <span>Thanks, your message is on its way. I’ll reply by email.</span>
            </p>
          )}
          {status === 'error' && (
            <p className="font-semibold">
              {failure} Your text is still here, so try again, or email{' '}
              <a href={`mailto:${profile.email}`} className="underline underline-offset-[0.18em]">
                {profile.email}
              </a>
              .
            </p>
          )}
        </div>
        <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto sm:self-end md:self-auto">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
      </div>
    </form>
  )
}
