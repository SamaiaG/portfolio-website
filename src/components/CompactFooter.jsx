// Compact dark footer (320px tall on desktop) for every page except Home and
// About, which keep the full closing screen (SiteFooter). Top: the closing
// line and one button; bottom: logo + links, then © and the legal links.
// `action`: "message" (default) → "Send a message" (/contact);
//           "cv" → "Download my CV" (used on /contact, where the form is).
// Styles: src/components/compact-footer.css.
import { Link } from 'react-router-dom'
import links from '../data/links.json'
import { useT, useSwitchTarget } from '../i18n'
import { LANG_NAMES } from '../i18n/languages'
import LangLink from '../i18n/LangLink'
import './compact-footer.css'

export default function CompactFooter({ action = 'message' }) {
  const t = useT()
  const other = useSwitchTarget()
  const newTab = <span className="sr-only">{t('common.newTab')}</span>
  return (
    <footer className="cfooter" aria-labelledby="cfooter-title">
      <div className="container cfooter__inner">
        <div className="cfooter__top">
          <h2 id="cfooter-title" className="cfooter__title">
            {t('footer.ctaTitle')}
          </h2>
          {action === 'cv' ? (
            <a className="btn btn-secondary btn-on-dark cfooter__button" href={links.cv} target="_blank" rel="noopener" data-goatcounter-click="cv-compact-footer">
              {t('common.downloadCv')}<span className="sr-only">{t('common.newTabPdf')}</span>
            </a>
          ) : (
            <LangLink className="btn btn-primary cfooter__button" to="/contact">{t('common.sendMessage')}</LangLink>
          )}
        </div>

        <div className="cfooter__bottom">
          <div className="cfooter__row">
            <LangLink className="cfooter__brand" to="/">
              <span className="logo-tile cfooter__logo" aria-hidden="true">{t('common.logoInitials')}</span>
              {t('common.brandName')}
            </LangLink>
            <nav aria-label={t('footer.ariaFooter')}>
              <ul className="cfooter__links">
                <li><LangLink className="text-link cfooter__link" to="/work">{t('nav.work')}</LangLink></li>
                <li><LangLink className="text-link cfooter__link" to="/about">{t('nav.about')}</LangLink></li>
                <li><LangLink className="text-link cfooter__link" to="/contact">{t('nav.contact')}</LangLink></li>
                <li><a className="text-link cfooter__link" href={links.linkedin} target="_blank" rel="noopener" data-goatcounter-click="linkedin-compact-footer">{t('footer.linkedin')}{newTab}</a></li>
                <li><a className="text-link cfooter__link" href={links.cv} target="_blank" rel="noopener" data-goatcounter-click="cv-compact-footer-link">{t('footer.cv')}{newTab}</a></li>
                <li>
                  {/* this page in the other language ("Deutsch" / "English") */}
                  <Link className="text-link cfooter__link" to={other.to} state={other.state} lang={other.lang} hrefLang={other.lang}>
                    {LANG_NAMES[other.lang].name}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className="cfooter__row cfooter__row--legal">
            <p className="cfooter__copy">{t('footer.copyright')}</p>
            <ul className="cfooter__legal" aria-label={t('footer.ariaLegal')}>
              <li><LangLink className="text-link" to="/impressum" lang="de">{t('footer.impressum')}</LangLink></li>
              <li><LangLink className="text-link" to="/datenschutz">{t('footer.privacy')}</LangLink></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
