import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import BackButton from '../components/BackButton'
import FadeIn from '../components/FadeIn'
import './contact.css'

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID
const EMAIL = 'samaiagahramanov@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/samaia-gahramanov/'
const CV_URL = 'https://drive.google.com/file/d/1EgJ6MqRQmT7_guZtThFwSn7cDFkXl-4Y/view'

function FormField({ label, type = 'text', value, onChange, multiline }) {
  const [focused, setFocused] = useState(false)

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: `1px solid ${focused ? 'var(--color-text)' : 'var(--color-border-strong)'}`,
    fontFamily: 'var(--font-body)',
    fontSize: '20px',
    lineHeight: 1.55,
    color: 'var(--color-text)',
    backgroundColor: 'var(--color-input)',
    outline: 'none',
    resize: multiline ? 'vertical' : 'none',
    transition: 'border-color 0.18s ease',
    boxSizing: 'border-box',
  }

  return (
    <div className={multiline ? 'contact-field contact-field--grow' : 'contact-field'} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label style={{ fontFamily: 'var(--font-body)', fontSize: '16px', fontWeight: 500, color: 'var(--color-text)' }}>
        {label}{' '}<span style={{ color: 'var(--color-accent-strong)' }}>•</span>
      </label>
      {multiline ? (
        <textarea value={value} onChange={onChange} required rows={6} style={inputStyle}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      ) : (
        <input type={type} value={value} onChange={onChange} required style={inputStyle}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      )}
    </div>
  )
}

export default function Contact() {
  usePageTitle('Contact | Samaia Gahramanov')
  const navigate = useNavigate()
  const [form, setForm] = useState({ Name: '', Email: '', Message: '' })
  const [status, setStatus] = useState('idle')

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))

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

      <main className="container contact-page">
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

            <ul className="contact-links" aria-label="Other ways to reach me">
              <li><a className="contact-link contact-link--green" href={`mailto:${EMAIL}`} title={EMAIL}>Email</a></li>
              <li>
                <a className="contact-link contact-link--blue" href={LINKEDIN_URL} target="_blank" rel="noopener">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className="contact-link contact-link--yellow" href={CV_URL} target="_blank" rel="noopener">
                  CV<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right: the frame with the fields (or the thank-you message after sending) */}
          {status === 'success' ? (
            <div className="contact-frame contact-frame--sent">
              <h2 className="contact-frame__title">Message sent!</h2>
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
              <FormField label="Your name" value={form.Name} onChange={set('Name')} />
              <FormField label="Email address" type="email" value={form.Email} onChange={set('Email')} />
              <FormField label="Your message" multiline value={form.Message} onChange={set('Message')} />

              {status === 'error' && (
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--color-err)', margin: 0 }}>
                  Something went wrong. Please try again or email me directly at samaiagahramanov@gmail.com
                </p>
              )}

              <div style={{ marginTop: '8px' }}>
                <Button variant="primary" type="submit" disabled={status === 'submitting'} style={{ width: '100%' }}>
                  {status === 'submitting' ? 'Sending…' : 'Send your message'}
                </Button>
              </div>
            </form>
          )}
        </div>
        </FadeIn>
      </main>

      <Footer />
    </div>
  )
}
