import { useState } from 'react'
import { BUSINESS } from '../business.config'
import { buildWhatsAppUrl } from '../lib/site'
import { ArrowRight, Clock, Mail, Phone, Pin, WhatsApp } from './Icons'

const EMPTY = { name: '', phone: '', service: '', description: '' }

export function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (form.phone.replace(/\D/g, '').length < 9) next.phone = 'Please enter a valid phone number.'
    if (!form.service) next.service = 'Please choose a service.'
    if (form.description.trim().length < 10) next.description = 'Tell us a little more about the project.'
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(`field-${Object.keys(next)[0]}`)?.focus()
      return
    }
    const message = [
      `Hello ${BUSINESS.name},`,
      `My name is ${form.name.trim()} (${form.phone.trim()}).`,
      `I'm interested in: ${form.service}.`,
      `Project details: ${form.description.trim()}`,
    ].join('\n')
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const details = [
    { icon: Phone, label: 'Call us', value: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phoneLink}` },
    { icon: WhatsApp, label: 'WhatsApp', value: 'Chat with the studio', href: buildWhatsAppUrl(`Hello ${BUSINESS.name}!`) },
    BUSINESS.email && { icon: Mail, label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
    { icon: Pin, label: 'Studio', value: BUSINESS.location },
    { icon: Clock, label: 'Hours', value: BUSINESS.hours },
  ].filter(Boolean)

  return (
    <section id="contact" className="section contact">
      <div className="contact-intro">
        <p className="kicker reveal">Start your project</p>
        <h2 className="display reveal">
          Let’s shape <em>your next space.</em>
        </h2>
        <p className="lead reveal">
          Tell us a little about your interior, furniture or kitchen project. Your message opens in
          WhatsApp so you can talk directly with the studio.
        </p>

        <ul className="contact-details reveal">
          {details.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <>
                <span className="contact-icon">
                  <Icon />
                </span>
                <span>
                  <small>{label}</small>
                  {value}
                </span>
              </>
            )
            return (
              <li key={label}>
                {href ? (
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <div>{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>

      <form className="contact-form reveal" onSubmit={submit} noValidate>
        <div className="form-head">
          <h3>Request a free consultation</h3>
          <p>Takes less than a minute.</p>
        </div>

        <div className="field-row">
          <Field id="name" label="Full name" error={errors.name}>
            <input id="field-name" autoComplete="name" value={form.name} onChange={update('name')} placeholder="Your name" aria-invalid={!!errors.name} />
          </Field>
          <Field id="phone" label="Phone number" error={errors.phone}>
            <input id="field-phone" type="tel" autoComplete="tel" value={form.phone} onChange={update('phone')} placeholder="+250 7__ ___ ___" aria-invalid={!!errors.phone} />
          </Field>
        </div>

        <fieldset className="field" aria-invalid={!!errors.service}>
          <legend>What can we help with?</legend>
          <div className="chips">
            {BUSINESS.services.map((service, index) => (
              <label className="chip" key={service}>
                <input
                  id={index === 0 ? 'field-service' : undefined}
                  type="radio"
                  name="service"
                  value={service}
                  checked={form.service === service}
                  onChange={update('service')}
                />
                <span>{service}</span>
              </label>
            ))}
          </div>
          {errors.service && <p className="field-error">{errors.service}</p>}
        </fieldset>

        <Field id="description" label="About your project" error={errors.description}>
          <textarea
            id="field-description"
            rows={4}
            value={form.description}
            onChange={update('description')}
            placeholder="Which room, approximate size, style you like, timeline…"
            aria-invalid={!!errors.description}
          />
        </Field>

        <button className="button button-brass button-block" type="submit">
          <WhatsApp /> Send via WhatsApp <ArrowRight />
        </button>
        <p className="form-note" role="status">
          {sent
            ? 'Thank you! WhatsApp has opened with your message. Just press send.'
            : 'No spam, no obligation. Your details go straight to our team on WhatsApp.'}
        </p>
      </form>
    </section>
  )
}

function Field({ id, label, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={`field-${id}`}>{label}</label>
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}
