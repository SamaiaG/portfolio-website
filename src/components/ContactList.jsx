import { useEffect, useRef, useState } from 'react'
import './contact-list.css'
import ExternalArrow from './ExternalArrow'

/* Line icons, 20 × 20 */
const Icon = ({ children }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
       strokeLinecap="round" strokeLinejoin="round" focusable="false">
    {children}
  </svg>
)
const EnvelopeIcon = () => (
  <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Icon>
)
const LinkedInIcon = () => (
  <Icon>
    <rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7" /><path d="M8 7v.01" />
    <path d="M12 17v-4a2 2 0 0 1 4 0v4" /><path d="M12 10v7" />
  </Icon>
)
const DocumentIcon = () => (
  <Icon>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" />
    <path d="M9 13h6" /><path d="M9 17h4" />
  </Icon>
)

/* Copy text to the clipboard; falls back to a hidden textarea where the
   Clipboard API isn't available (it needs https or localhost) */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return
  } catch { /* use the fallback below */ }
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try { document.execCommand('copy') } finally { ta.remove() }
}

/* Contact page: Email (address link + Copy), LinkedIn and CV as one calm list */
export default function ContactList({ email, linkedinUrl, cvUrl }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    await copyText(email)
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  // "linkedin.com/in/samaia-gahramanov" from the full URL
  const linkedinShort = linkedinUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

  return (
    <ul className="contact-list" aria-label="Other ways to reach me">
      {/* Email: the address is the link; the Copy button copies it */}
      <li className="contact-row">
        <span className="contact-ico" aria-hidden="true"><EnvelopeIcon /></span>
        <span className="contact-text">
          <span className="contact-label">Email</span>
          <a className="contact-detail" href={`mailto:${email}`}>{email}</a>
        </span>
        <button type="button" className="contact-action" onClick={copyEmail} data-goatcounter-click="email-copy">
          {copied ? 'Copied' : 'Copy'}
        </button>
        <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
      </li>

      {/* LinkedIn and CV: the whole row is the link */}
      <li>
        {/* the visible text is the link's name (voice control users say what they see) */}
        <a className="contact-row" href={linkedinUrl} target="_blank" rel="noopener" data-goatcounter-click="linkedin-contact">
          <span className="contact-ico" aria-hidden="true"><LinkedInIcon /></span>
          <span className="contact-text">
            <span className="contact-label">LinkedIn</span>
            <span className="contact-detail">{linkedinShort}</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
          <span className="contact-arrow" aria-hidden="true"><ExternalArrow /></span>
        </a>
      </li>
      <li>
        <a className="contact-row" href={cvUrl} target="_blank" rel="noopener" data-goatcounter-click="cv-contact">
          <span className="contact-ico" aria-hidden="true"><DocumentIcon /></span>
          <span className="contact-text">
            <span className="contact-label">CV</span>
            <span className="contact-detail">View or download (PDF)</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
          <span className="contact-arrow" aria-hidden="true"><ExternalArrow /></span>
        </a>
      </li>
    </ul>
  )
}
