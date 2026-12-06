import { Link } from 'react-router-dom'
import './footer.css'

import links from '../data/links.json'
const CV_URL = links.cv // shared: src/data/links.json
const LINKEDIN_URL = 'https://www.linkedin.com/in/samaia-gahramanov/'

/* Plain text link. External links open in a new tab; internal ones (to=) stay in the site */
function FooterLink({ href, to, label, note = 'opens in a new tab', track }) {
  if (to) {
    return <Link className="footer-link" to={to}>{label}</Link>
  }
  return (
    <a className="footer-link" href={href} target="_blank" rel="noopener" data-goatcounter-click={track}>
      {label}
      <span className="sr-only"> ({note})</span>
    </a>
  )
}

export default function Footer() {
  return (
    <footer id="contact" className="footer">

      {/* Bottom bar: copyright left, links right */}
      <div className="container footer__bottom">
        <p>© Samaia Gahramanov 2026   |  UX/UI Designer   |   Germany</p>
        <ul className="footer__links">
          <li><FooterLink href={LINKEDIN_URL} label="LinkedIn" track="linkedin-footer" /></li>
          <li><FooterLink href={CV_URL} label="CV" note="PDF, opens in a new tab" track="cv-footer" /></li>
          <li><FooterLink to="/contact" label="Contact" /></li>
        </ul>
      </div>
    </footer>
  )
}
