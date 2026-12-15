// Closing section + footer of the new design (dark, one screen tall): the
// call to action on top, the footer at the bottom. Used on Home and About;
// every other page with a footer uses CompactFooter.jsx.
// Styles: src/components/site-footer.css.
import { Link } from 'react-router-dom'
import links from '../data/links.json'
import { useT, useSwitchTarget } from '../i18n'
import { LANG_NAMES } from '../i18n/languages'
import LangLink from '../i18n/LangLink'
import './site-footer.css'

export default function SiteFooter() {
  const t = useT()
  const other = useSwitchTarget()
  const newTab = <span className="sr-only">{t('common.newTab')}</span>
  return (
    <div className="site-close">
      <section className="container site-close__cta" aria-labelledby="close-title">
        <h2 id="close-title" className="site-close__title">
          {t('footer.ctaTitle')}
        </h2>
        <p className="site-close__text">
          {t('footer.ctaText')}
        </p>
        <div className="site-close__buttons">
          <LangLink className="btn btn-primary" to="/contact">{t('common.sendMessage')}</LangLink>
          <a className="btn btn-secondary btn-on-dark" href={links.cv} target="_blank" rel="noopener" data-goatcounter-click="cv-footer">
            {t('common.downloadCv')}<span className="sr-only">{t('common.newTabPdf')}</span>
          </a>
        </div>
      </section>

      <footer className="container site-footer">
        <div className="site-footer__row">
          <LangLink className="site-footer__brand" to="/">
            <span className="logo-tile" aria-hidden="true">{t('common.logoInitials')}</span>
            {t('common.brandName')}
          </LangLink>
          <div className="site-footer__cols">
            <ul className="site-footer__links" aria-label={t('footer.ariaPages')}>
              <li><LangLink className="text-link" to="/work">{t('nav.work')}</LangLink></li>
              <li><LangLink className="text-link" to="/about">{t('nav.about')}</LangLink></li>
              <li><LangLink className="text-link" to="/contact">{t('nav.contact')}</LangLink></li>
              <li><LangLink className="text-link" to="/explorations">{t('footer.explorations')}</LangLink></li>
            </ul>
            <ul className="site-footer__links" aria-label={t('footer.ariaElsewhere')}>
              <li><a className="text-link" href={links.linkedin} target="_blank" rel="noopener" data-goatcounter-click="linkedin-footer">{t('footer.linkedin')}{newTab}</a></li>
              <li><a className="text-link" href={links.cv} target="_blank" rel="noopener" data-goatcounter-click="cv-footer-link">{t('footer.cv')}{newTab}</a></li>
              <li>
                {/* this page in the other language ("Deutsch" / "English") */}
                <Link className="text-link" to={other.to} state={other.state} lang={other.lang} hrefLang={other.lang}>
                  {LANG_NAMES[other.lang].name}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="site-footer__row site-footer__row--legal">
          <p className="site-footer__copy">{t('footer.copyright')}</p>
          <ul className="site-footer__legal" aria-label={t('footer.ariaLegal')}>
            <li><LangLink className="text-link" to="/impressum" lang="de">{t('footer.impressum')}</LangLink></li>
            <li><LangLink className="text-link" to="/datenschutz">{t('footer.privacy')}</LangLink></li>
          </ul>
        </div>
      </footer>
    </div>
  )
}
