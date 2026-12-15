import { useT } from '../i18n'
import LangLink from '../i18n/LangLink'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import imageSizes from '../data/image-sizes.json'
import links from '../data/links.json'
import './about.css'

// portrait, 3:4 on white (made from myphoto-denoised.png), in a rounded
// frame (about.css)
const PHOTO = '/assets/about-photo.webp'
const [PHOTO_W, PHOTO_H] = imageSizes[PHOTO]

// About: four sections, each at least one screen tall: intro (with the
// portrait photo), My path, Skills and tools, and the dark closing
// section with the footer (SiteFooter, the same as on Home).
// Texts, including the languages, the path and the skills: about.* in
// src/i18n/<lang>.json.

export default function About() {
  const t = useT()
  return (
    <div className="about-page">
      <Navbar />
      <main id="main" tabIndex={-1}>

        {/* 1) Intro */}
        <section className="about-intro" aria-labelledby="about-title">
          <div className="container about-intro__grid">
            <h1 id="about-title" className="about-intro__title hero-enter">
              {t('about.title')}
            </h1>
            <p className="about-intro__lead hero-enter">
              {t('about.lead')}
            </p>
            <div className="about-intro__buttons hero-enter">
              <a className="btn btn-primary" href={links.cv} target="_blank" rel="noopener" data-goatcounter-click="cv-about">
                {t('common.downloadCv')}<span className="sr-only">{t('common.newTabPdf')}</span>
              </a>
              <LangLink className="btn btn-secondary" to="/contact">{t('common.sendMessage')}</LangLink>
            </div>
            <div className="about-intro__languages hero-enter">
              <h2 id="languages" className="about-intro__languages-title">{t('about.languagesTitle')}</h2>
              <ul className="languages">
                {t('about.languages').map(l => (
                  <li key={l.name} className="languages__item">
                    <span className="languages__name">{l.name}</span>
                    <span className="languages__level">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* fades in 150ms after the text */}
            <div className="about-intro__figure hero-enter hero-enter--image">
              <img
                className="about-intro__photo"
                src={PHOTO}
                alt={t('about.photoAlt')}
                width={PHOTO_W}
                height={PHOTO_H}
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        {/* 2) My path */}
        <section className="about-section about-section--surface" aria-labelledby="path-title">
          <div className="container">
            <h2 id="path-title" className="about-section__title">
              {t('about.path.title')}
              <span className="about-section__title-second"> {t('about.path.titleSecond')}</span>
            </h2>
            <ol className="timeline">
              {t('about.path.steps').map(step => (
                <li key={step.title} className="timeline__row">
                  <p className="timeline__date">{step.date}</p>
                  <h3 className="timeline__title">{step.title}</h3>
                  <p className="timeline__text">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3) Skills and tools */}
        <section id="skills" className="about-section" aria-labelledby="skills-title">
          <div className="container">
            <h2 id="skills-title" className="about-section__title">
              {t('about.skills.title')}
              <span className="about-section__title-second"> {t('about.skills.titleSecond')}</span>
            </h2>
            <div className="skills">
              {t('about.skills.groups').map(group => (
                <div key={group.title} className="skills__group">
                  <h3 className="skills__title">{group.title}</h3>
                  <ul className="chips">
                    {group.items.map(item => <li key={item} className="chip">{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="about-outside">
              <p className="about-outside__text">
                {t('about.outsideText')}
              </p>
              <LangLink className="btn btn-secondary" to="/explorations">{t('about.outsideLink')}</LangLink>
            </div>
          </div>
        </section>

      </main>

      {/* 4) Closing section + footer */}
      <SiteFooter />
    </div>
  )
}
