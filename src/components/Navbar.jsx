import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang, useT, useSwitchTarget } from '../i18n'
import { LANG_NAMES, stripLang } from '../i18n/languages'
import LangLink from '../i18n/LangLink'
import './navbar.css'

const links = [
  // case studies live under /work/..., so Work stays marked there
  { to: '/work', label: 'nav.work', match: p => p.startsWith('/work') },
  { to: '/about', label: 'nav.about', match: p => p.startsWith('/about') },
  { to: '/contact', label: 'nav.contact', match: p => p.startsWith('/contact') },
]

function NavLinks({ onNavigate, className = 'text-link nav__link' }) {
  const t = useT()
  // the same item is marked in both languages: compare without /de
  const path = stripLang(useLocation().pathname)
  return links.map(l => (
    <LangLink
      key={l.to}
      to={l.to}
      className={className}
      aria-current={l.match(path) ? 'page' : undefined}
      onClick={onNavigate}
    >
      {t(l.label)}
    </LangLink>
  ))
}

/* The other language: the same page in that language (/work/pentis ↔
   /de/work/pentis). Shows "DE" or "EN"; its name is the language's own
   ("Deutsch", "English"), read in that language (lang). */
function LangSwitch({ onNavigate }) {
  const { lang, to } = useSwitchTarget()
  return (
    <Link to={to} className="nav__lang-option" lang={lang} hrefLang={lang} onClick={onNavigate}>
      <span className="link-underline" aria-hidden="true">{LANG_NAMES[lang].short}</span>
      <span className="sr-only">{LANG_NAMES[lang].name}</span>
    </Link>
  )
}

/* The current language: plain text, marked as current */
function LangCurrent() {
  const lang = useLang()
  return (
    <span className="nav__lang-option nav__lang-option--current" aria-current="true" lang={lang}>
      <span aria-hidden="true">{LANG_NAMES[lang].short}</span>
      <span className="sr-only">{LANG_NAMES[lang].name}</span>
    </span>
  )
}

/* Navbar: logo + name left; Work, About, Contact, EN / DE and
   "Send a message" right. Below 1024px: logo + name, the other language
   and the menu button; the menu opens below the bar. */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const t = useT()
  const lang = useLang()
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
      <nav className="nav" aria-label={t('nav.ariaMain')}>
        <div className="container nav__bar">
          <LangLink to="/" className="nav__brand" onClick={close}>
            <span className="logo-tile" aria-hidden="true">{t('common.logoInitials')}</span>
            <span className="nav__name">{t('common.brandName')}</span>
          </LangLink>

          <div className="nav__right">
            {/* wide screens */}
            <div className="nav__links">
              <NavLinks />
            </div>
            {/* EN / DE, always in this order; the current one is plain text */}
            <div className="nav__lang nav__lang--wide" role="group" aria-label={t('nav.ariaLanguage')}>
              {lang === 'en' ? <LangCurrent /> : <LangSwitch />}
              <span className="nav__lang-sep" aria-hidden="true">/</span>
              {lang === 'de' ? <LangCurrent /> : <LangSwitch />}
            </div>
            <LangLink to="/contact" className="btn btn-primary nav__cta">{t('common.sendMessage')}</LangLink>

            {/* narrow screens: only the other language */}
            <div className="nav__lang nav__lang--narrow">
              <LangSwitch onNavigate={close} />
            </div>
            <button
              ref={toggleRef}
              type="button"
              className="nav__toggle"
              onClick={() => setMenuOpen(o => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={t('nav.openMenu')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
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
          <div className="container nav__menu-inner">
            <NavLinks onNavigate={close} className="nav__menu-link" />
            <LangLink to="/contact" className="btn btn-primary nav__menu-cta" onClick={close}>{t('common.sendMessage')}</LangLink>
          </div>
        </div>
      </nav>
    </header>
  )
}
