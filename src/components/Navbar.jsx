import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme, toggleTheme } from '../theme'
import './navbar.css'

const links = [
  // case studies live under /work/..., so Work stays highlighted there
  { to: '/', label: 'Home', match: p => p === '/' },
  { to: '/work', label: 'Work', match: p => p.startsWith('/work') },
  // Explorations is not in the menu: it's reached from the sketchbook on the
  // room's desk and from the "CSS Illustrations" link on the About page
  { to: '/about', label: 'About me', match: p => p.startsWith('/about') },
  { to: '/contact', label: 'Contact', match: p => p.startsWith('/contact') },
]


function NavLinks({ pathname, onNavigate }) {
  return (
    <>
      {links.map(l => (
        <Link
          key={l.to}
          to={l.to}
          className="nav__link"
          aria-current={l.match(pathname) ? 'page' : undefined}
          onClick={onNavigate}
        >
          {l.label}
        </Link>
      ))}
    </>
  )
}

/* Lamp: switches the whole site (and the room) between day and night.
   A toggle button: the name stays "Dark mode", aria-pressed says whether it
   is on (a name that also flipped would announce the state twice). The
   tooltip says what a click does. */
function LampToggle() {
  const dark = useTheme() === 'night'
  const tip = dark ? 'Switch the lamp off (light mode)' : 'Switch the lamp on (dark mode)'
  return (
    <button type="button" className="nav__lamp" onClick={toggleTheme} aria-pressed={dark} aria-label="Dark mode" title={tip}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {/* shade, stem, base */}
        <path d="M8 3h8l3 7H5z" fill={dark ? 'currentColor' : 'none'} />
        <path d="M12 10v11M8 21h8" />
        {/* light rays when on */}
        {dark && <path d="M7 13l-2 2M17 13l2 2M12 13v1.5" />}
      </svg>
    </button>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const close = () => setMenuOpen(false)
  const toggleRef = useRef(null)

  // Escape closes the menu and puts focus back on the menu button
  useEffect(() => {
    if (!menuOpen) return
    const onKey = e => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <div className="nav__bar">
          <Link to="/" className="nav__brand" onClick={close}>
            {/* The logo is the only thing in this link, so its alt names the link.
                Two versions: the CSS shows the light or dark one to match the theme
                (the hidden one is display: none, so it is never read out twice) */}
            <img className="nav__logo nav__logo--light" src="/assets/sg-logo.svg" alt="Samaia Gahramanov, home" width="44" height="44" />
            <img className="nav__logo nav__logo--dark" src="/assets/sg-logo-dark.svg" alt="Samaia Gahramanov, home" width="44" height="44" />
          </Link>

          {/* Right: links (desktop) + lamp, or lamp + menu toggle (mobile) */}
          <div className="nav__right">
            <div className="nav__links">
              <NavLinks pathname={pathname} />
            </div>
            <LampToggle />

            {/* Mobile menu toggle */}
            <button
              ref={toggleRef}
              type="button"
              className="nav__toggle"
              onClick={() => setMenuOpen(o => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                {menuOpen
                  ? <path d="M6 6l12 12M18 6L6 18" />
                  : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu: always in the page (so aria-controls points at it),
            hidden while closed */}
        <div id="mobile-menu" className="nav__menu" hidden={!menuOpen}>
          <NavLinks pathname={pathname} onNavigate={close} />
        </div>
      </nav>
    </header>
  )
}
