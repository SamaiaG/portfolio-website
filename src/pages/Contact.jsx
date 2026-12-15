import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useT, useLocalePath } from '../i18n'
import LangLink from '../i18n/LangLink'
import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import './contact.css'
import links from '../data/links.json'

// No Formspree id at build time (vite.config.js logs a warning then): the
// form offers "Email me instead" (a mailto link) instead of posting to
// /f/undefined
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID
const EMAIL = links.email

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// the form's own check (the browser's bubbles are off: noValidate), so the
// messages look like the site and are read out (role="alert")
function validate(form, t) {
  const errors = {}
  if (!form.Name.trim()) errors.Name = t('contact.errorName')
  if (!form.Email.trim()) errors.Email = t('contact.errorEmail')
  else if (!EMAIL_RE.test(form.Email.trim())) errors.Email = t('contact.errorEmailInvalid')
  if (!form.Message.trim()) errors.Message = t('contact.errorMessage')
  return errors
}

/* One field: a real <label for>, the error under the field (role="alert",
   tied to the field with aria-describedby) */
function FormField({ label, name, type = 'text', autoComplete, value, onChange, error, multiline, fieldRef }) {
  const id = useId()
  const errorId = `${id}-error`
  const shared = {
    id,
    name,
    value,
    onChange,
    ref: fieldRef,
    required: true,
    className: 'contact-input',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }
  return (
    <div className="contact-field">
      <label htmlFor={id} className="contact-label">{label}</label>
      {multiline
        ? <textarea {...shared} rows={6} />
        : <input {...shared} type={type} autoComplete={autoComplete} />}
      {error && <p id={errorId} role="alert" className="contact-error">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const t = useT()
  const lp = useLocalePath()
  const navigate = useNavigate()
  const newTab = <span className="sr-only">{t('common.newTab')}</span>
  const [form, setForm] = useState({ Name: '', Email: '', Message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)

  const set = key => e => {
    const value = e.target.value
    setForm(f => ({ ...f, [key]: value }))
    // a fixed field loses its message right away
    if (errors[key]) setErrors(er => ({ ...er, [key]: undefined }))
  }

  // After sending, the form is replaced by the thank-you message: move focus
  // to its heading, so keyboard and screen reader users land on it
  const sentRef = useRef(null)
  useEffect(() => {
    if (status === 'success') sentRef.current?.focus()
  }, [status])

  const handleSubmit = async e => {
    e.preventDefault()
    const found = validate(form, t)
    setErrors(found)
    const first = ['Name', 'Email', 'Message'].find(k => found[k])
    if (first) {
      const refs = { Name: nameRef, Email: emailRef, Message: messageRef }
      refs[first].current?.focus()
      return
    }
    setStatus('submitting')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  // fallback without Formspree: the mail program opens with what was typed
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(form.Name ? t('contact.mailSubject', { name: form.Name }) : t('contact.mailSubjectEmpty'))}&body=${encodeURIComponent(form.Message)}`

  return (
    <div className="contact-screen">
      <Navbar />

      <main id="main" tabIndex={-1} className="contact-main">
        <div className="container contact-grid">

          {/* Left: title, intro, three ways to reach me */}
          <div className="contact-intro hero-enter">
            <h1 className="contact-title">{t('contact.title')}</h1>
            <p className="contact-text">
              {t('contact.text')}
            </p>
            <ul className="contact-rows">
              <li>
                <a className="contact-row" href={`mailto:${EMAIL}`} data-goatcounter-click="email-contact">
                  <span>{t('contact.emailMe')}</span>
                  <span className="contact-row__arrow" aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a className="contact-row" href={links.linkedin} target="_blank" rel="noopener" data-goatcounter-click="linkedin-contact">
                  <span>{t('contact.linkedin')}{newTab}</span>
                  <span className="contact-row__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a className="contact-row" href={links.cv} target="_blank" rel="noopener" data-goatcounter-click="cv-contact">
                  <span>{t('contact.cv')}{newTab}</span>
                  <span className="contact-row__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right: the form card (or the thank-you message after sending) */}
          {status === 'success' ? (
            <div className="contact-card contact-card--sent hero-enter hero-enter--image">
              <h2 className="contact-card__title" ref={sentRef} tabIndex={-1}>{t('contact.sentTitle')}</h2>
              <p className="contact-text">
                {t('contact.sentText')}
              </p>
              <button type="button" className="btn btn-primary" onClick={() => navigate(lp('/'))}>{t('contact.goHome')}</button>
            </div>
          ) : (
            <form className="contact-card hero-enter hero-enter--image" onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title">
              <h2 id="contact-form-title" className="contact-card__title">{t('contact.formTitle')}</h2>
              <div className="contact-pair">
                <FormField label={t('contact.labelName')} name="name" autoComplete="name" value={form.Name} onChange={set('Name')} error={errors.Name} fieldRef={nameRef} />
                <FormField label={t('contact.labelEmail')} name="email" type="email" autoComplete="email" value={form.Email} onChange={set('Email')} error={errors.Email} fieldRef={emailRef} />
              </div>
              <FormField label={t('contact.labelMessage')} name="message" multiline value={form.Message} onChange={set('Message')} error={errors.Message} fieldRef={messageRef} />

              <p className="contact-consent">
                {t('contact.consentBefore')}<LangLink to="/datenschutz">{t('contact.consentLink')}</LangLink>{t('contact.consentAfter')}
              </p>

              {/* role="alert": read out as soon as it appears */}
              {status === 'error' && (
                <p role="alert" className="contact-error">
                  {t('contact.sendError', { email: EMAIL })}
                </p>
              )}

              {FORMSPREE_ID ? (
                <button type="submit" className="btn btn-primary contact-submit" disabled={status === 'submitting'} data-goatcounter-click="contact-form-submit">
                  {status === 'submitting' ? t('contact.sending') : t('contact.send')}
                </button>
              ) : (
                <a className="btn btn-primary contact-submit" href={mailto} data-goatcounter-click="contact-form-mailto">
                  {t('contact.emailInstead')}
                </a>
              )}
            </form>
          )}
        </div>
      </main>

      <CompactFooter action="cv" />
    </div>
  )
}
