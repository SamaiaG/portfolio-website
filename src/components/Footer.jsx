import { Link } from 'react-router-dom'
import './footer.css'

import links from '../data/links.json'
const CV_URL = links.cv // shared: src/data/links.json
const LINKEDIN_URL = 'https://www.linkedin.com/in/samaia-gahramanov/'

/* Plain text link. External links open in a new tab; internal ones (to=) stay in the site */
function FooterLink({ href, to, label, note = 'opens in a new tab', track, lang }) {
  if (to) {
    return <Link className="footer-link" to={to} lang={lang}>{label}</Link>
  }
  return (
    <a className="footer-link" href={href} target="_blank" rel="noopener" data-goatcounter-click={track}>
      {label}
      <span className="sr-only"> ({note})</span>
    </a>
  )
}

/* Desktop: one row of links (contact on the left, legal on the right),
   the © line centred below. Phones: everything in one left-aligned column,
   © last. */
export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer__inner">
        <div className="footer__row">
          <ul className="footer__links">
            <li><FooterLink href={LINKEDIN_URL} label="LinkedIn" track="linkedin-footer" /></li>
            <li><FooterLink href={CV_URL} label="CV" note="PDF, opens in a new tab" track="cv-footer" /></li>
            <li><FooterLink to="/contact" label="Contact" /></li>
          </ul>
          {/* Impressum is the German legal term (lang="de" for screen readers) */}
          <ul className="footer__links" aria-label="Legal">
            <li><FooterLink to="/impressum" label="Impressum" lang="de" /></li>
            <li><FooterLink to="/datenschutz" label="Privacy Policy" /></li>
          </ul>
        </div>
        <p className="footer__copy">© Samaia Gahramanov 2026   |  UX/UI Designer   |   Germany</p>
      </div>
    </footer>
  )
}
