import { Link } from 'react-router-dom'
import './footer.css'

const CV_URL = 'https://drive.google.com/file/d/15ZE4HZh9XWTJM0cPTBPSFiK9_RGdxbqe/view?usp=sharing'
const LINKEDIN_URL = 'https://www.linkedin.com/in/samaia-gahramanov/'

/* Plain text link. External links open in a new tab; internal ones (to=) stay in the site */
function FooterLink({ href, to, label, note = 'opens in a new tab' }) {
  if (to) {
    return <Link className="footer-link" to={to}>{label}</Link>
  }
  return (
    <a className="footer-link" href={href} target="_blank" rel="noopener">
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
          <li><FooterLink href={LINKEDIN_URL} label="LinkedIn" /></li>
          <li><FooterLink href={CV_URL} label="CV" note="PDF, opens in a new tab" /></li>
          <li><FooterLink to="/contact" label="Contact" /></li>
        </ul>
      </div>
    </footer>
  )
}
