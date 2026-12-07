import { useEffect, useId, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import BackButton from '../components/BackButton'
import FadeIn from '../components/FadeIn'
import ContactList from '../components/ContactList'
import './contact.css'
import links from '../data/links.json'

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID
const EMAIL = 'samaiagahramanov@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/samaia-gahramanov/'
const CV_URL = links.cv // shared: src/data/links.json

/* One form field: the label is tied to the field (htmlFor / id), so screen
   readers name it. Focus shows the site's focus ring (index.css) plus a darker
   border. All fields are required; the note above the fields says so, and the
   dot after each label is decoration only. */
function FormField({ label, name, type = 'text', autoComplete, value, onChange, multiline }) {
  const id = useId()
  const [focused, setFocused] = useState(false)

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: `1px solid ${focused ? 'var(--color-text)' : 'var(--color-border-input)'}`,
    fontFamily: 'var(--font-body)',
    fontSize: '20px',
    lineHeight: 1.55,
    color: 'var(--color-text)',
    backgroundColor: 'var(--color-input)',
    resize: multiline ? 'vertical' : 'none',
    transition: 'border-color 0.18s ease',
    boxSizing: 'border-box',
  }
  const shared = {
    id, name, value, onChange, required: true, style: inputStyle,
    onFocus: () => setFocused(true), onBlur: () => setFocused(false),
  }

  return (
    <div className={multiline ? 'contact-field contact-field--grow' : 'contact-field'} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label htmlFor={id} style={{ fontFamily: 'var(--font-body)', fontSize: '16px', fontWeight: 500, color: 'var(--color-text)' }}>
        {label}{' '}<span aria-hidden="true" style={{ color: 'var(--color-accent-strong)' }}>•</span>
      </label>
      {multiline
        ? <textarea {...shared} rows={6} />
        : <input {...shared} type={type} autoComplete={autoComplete} />}
    </div>
  )
}

export default function Contact() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ Name: '', Email: '', Message: '' })
  const [status, setStatus] = useState('idle')

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))

  // After sending, the form is replaced by the thank-you message: move focus
  // to its heading, so keyboard and screen reader users land on it
  const sentRef = useRef(null)
  useEffect(() => {
    if (status === 'success') sentRef.current?.focus()
  }, [status])

  const handleSubmit = async e => {
    e.preventDefault()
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

  return (
    <div className="contact-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <main id="main" tabIndex={-1} className="container contact-page">
        {/* Back stands alone above the content, like on the other pages */}
        <BackButton className="contact-back" />

        {/* the content fades in (like on Work and About); Back stays still */}
        <FadeIn className="contact-fade">
        <div className="contact-layout">

          {/* Left: title, description, other ways to reach me */}
          <div className="contact-intro">
            <h1 className="contact-title">
              Let's get in touch!
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.4rem', lineHeight: 1.65, color: 'var(--color-text-muted)', margin: 0 }}>
              Have a question, idea, or opportunity? Leave a message and I'll get back to you.
              I usually reply within 1–2 days.
            </p>

            <ContactList email={EMAIL} linkedinUrl={LINKEDIN_URL} cvUrl={CV_URL} />
          </div>

          {/* Right: the frame with the fields (or the thank-you message after sending) */}
          {status === 'success' ? (
            <div className="contact-frame contact-frame--sent">
              <h2 className="contact-frame__title" ref={sentRef} tabIndex={-1}>Message sent!</h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.4rem', lineHeight: 1.65, color: 'var(--color-text-muted)', margin: 0 }}>
                Thanks for reaching out. I'll get back to you within 1–2 days.
              </p>
              <div style={{ alignSelf: 'stretch' }}>
                <Button variant="primary" onClick={() => navigate(-1)} style={{ width: '100%' }}>Go back</Button>
              </div>
            </div>
          ) : (
            <form className="contact-frame" onSubmit={handleSubmit}>
              <h2 className="contact-frame__title">Send a message</h2>
              <p className="contact-required" style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--color-text-muted)', margin: 0 }}>
                All fields are required.
              </p>
              <FormField label="Your name" name="name" autoComplete="name" value={form.Name} onChange={set('Name')} />
              <FormField label="Email address" name="email" type="email" autoComplete="email" value={form.Email} onChange={set('Email')} />
              <FormField label="Your message" name="message" multiline value={form.Message} onChange={set('Message')} />

              {/* role="alert": read out as soon as it appears */}
              {status === 'error' && (
                <p role="alert" style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--color-err)', margin: 0 }}>
                  Something went wrong. Please try again or email me directly at samaiagahramanov@gmail.com
                </p>
              )}

              <div style={{ marginTop: '8px' }}>
                <Button variant="primary" type="submit" disabled={status === 'submitting'} style={{ width: '100%' }} track="contact-form-submit">
                  {status === 'submitting' ? 'Sending…' : 'Send your message'}
                </Button>
              </div>
              <p className="contact-consent" lang="de">
                Mit dem Absenden stimmen Sie zu, dass Ihre Angaben zur Beantwortung Ihrer Anfrage verarbeitet werden. Mehr in der <Link to="/datenschutz">Datenschutzerklärung</Link>.
              </p>
            </form>
          )}
        </div>
        </FadeIn>
      </main>

      <Footer />
    </div>
  )
}
