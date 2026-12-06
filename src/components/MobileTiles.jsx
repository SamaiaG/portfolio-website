import { Link } from 'react-router-dom'

import links from '../data/links.json'
const CV_URL = links.cv // shared: src/data/links.json

/* Mini versions of the room objects. They keep their own colours in both
   themes (they are things in the room). */
function Books() {
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      <rect x="10" y="10" width="8" height="32" rx="1.5" fill="#8C4A4A" />
      <rect x="20" y="6" width="9" height="36" rx="1.5" fill="#7F9583" />
      <rect x="31" y="13" width="8" height="29" rx="1.5" fill="#E0B83A" />
      <rect x="43" y="9" width="8" height="33" rx="1.5" fill="#434040" transform="rotate(14 51 42)" />
      <rect x="4" y="42" width="56" height="4" rx="1" fill="#A0704F" />
    </svg>
  )
}

function Window() {
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      <path d="M18 46V20a14 14 0 0 1 28 0v26z" fill="#BFE0F2" stroke="#FFFAF2" strokeWidth="3" />
      <rect x="25" y="32" width="5" height="13" fill="#7E97A8" />
      <polygon points="25,33 27.5,22 30,33" fill="#7E97A8" />
      <rect x="34" y="32" width="5" height="13" fill="#7E97A8" />
      <polygon points="34,33 36.5,22 39,33" fill="#7E97A8" />
    </svg>
  )
}

function Paper() {
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      <g transform="rotate(-4 32 26)">
        <rect x="14" y="6" width="36" height="40" rx="2" fill="#FDFCF9" stroke="#E7DCCF" strokeWidth="1.5" />
        <rect x="20" y="15" width="16" height="3" rx="1.5" fill="#D9CFC3" />
        <rect x="20" y="22" width="24" height="3" rx="1.5" fill="#D9CFC3" />
        <rect x="20" y="29" width="24" height="3" rx="1.5" fill="#D9CFC3" />
        <rect x="20" y="36" width="18" height="3" rx="1.5" fill="#D9CFC3" />
      </g>
      <circle cx="32" cy="7" r="3" fill="#8C4A4A" />
    </svg>
  )
}

/* the sketchbook from the room's desk */
function Sketchbook() {
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      {/* lying flat, so it fills the width and sits on the bottom like the others */}
      <g transform="translate(0 25) scale(0.57)">
        <ellipse cx="54" cy="35" rx="50" ry="3" fill="rgba(60,40,20,0.18)" />
        <path d="M5 26 H97 V32 Q97 34 95 34 H7 Q5 34 5 32 Z" fill="#7F9583" />
        <rect x="7" y="23" width="88" height="8" fill="#FDFCF9" />
        <path d="M15 6 H105 Q107 6 106 8 L97 23 H5 L14 7 Q14.5 6 15 6 Z" fill="#7F9583" />
        <path d="M40 10 H72 L68.5 18 H36.5 Z" fill="#FDFCF9" />
        <path d="M17 7 q-6 0 -5 4 M14.5 11.5 q-6 0 -5 4 M12 16 q-6 0 -5 4 M9.5 20.5 q-6 0 -5 4" fill="none" stroke="#6F6F74" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M58 21 L96 9 L98 12 L60 24 Z" fill="#E0B83A" />
        <path d="M96 9 L100 7.8 L102 10.8 L98 12 Z" fill="#8C4A4A" />
        <path d="M58 21 L60 24 L52 24.5 Z" fill="#E9D3B5" />
      </g>
    </svg>
  )
}

const tiles = [
  { label: 'Skills + tools', to: '/about#skills', Icon: Books },
  { label: 'About me', to: '/about', Icon: Window },
  { label: 'Explorations', to: '/explorations', Icon: Sketchbook },
  { label: 'CV', href: CV_URL, Icon: Paper, note: 'PDF, opens in a new tab', track: 'cv-tile' },
]

/* Mobile only: 2 × 2 tiles that stand in for the wall objects
   (gallery, shelf, board) the phone layout of the room leaves out. */
export default function MobileTiles() {
  return (
    <section className="container mobile-tiles" aria-label="More about me">
      <ul className="mobile-tiles__grid">
        {tiles.map(({ label, to, href, Icon, note = 'opens in a new tab', track }) => (
          <li key={label}>
            {href ? (
              <a className="tile" href={href} target="_blank" rel="noopener" data-goatcounter-click={track}>
                <Icon />
                <span>{label}<span className="sr-only"> ({note})</span></span>
              </a>
            ) : (
              <Link className="tile" to={to}>
                <Icon />
                <span>{label}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
