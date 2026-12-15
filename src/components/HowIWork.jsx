// Home: "How I work". Three principles, each with proof from a project, and
// what I use (brand icons from the simple-icons package, in each brand's
// own colour). Styles: src/pages/home.css.
import { useT } from '../i18n'
import { siFigma, siSketch, siHtml5, siCss, siWebflow, siFramer, siNotion, siMiro, siGithub, siClaude } from 'simple-icons'

/* 20px stroke icons (accent colour via currentColor), decorative */
const ICONS = {
  people: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" />
      <path d="M18 14.3c2.1.7 3.5 2.8 3.5 5.7" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  code: (
    <>
      <path d="M8 6l-6 6 6 6" />
      <path d="M16 6l6 6-6 6" />
    </>
  ),
}

/* the three principles, in order (texts: home.how.principles.<icon>) */
const PRINCIPLES = ['people', 'wrench', 'code']

/* tool and brand names: the same in every language */

const TOOLS = [
  { name: 'Figma', icon: siFigma },
  { name: 'Sketch', icon: siSketch },
  { name: 'HTML', icon: siHtml5 },
  { name: 'CSS', icon: siCss },
  { name: 'Webflow', icon: siWebflow },
  { name: 'Framer', icon: siFramer },
  { name: 'Notion', icon: siNotion },
  { name: 'Miro', icon: siMiro },
  { name: 'GitHub', icon: siGithub },
  { name: 'Claude Code', icon: siClaude },
]

export default function HowIWork() {
  const t = useT()
  return (
    <section id="how" className="home-section" aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="home-section__title">
          {t('home.how.title')}
          <span className="home-section__title-second"> {t('home.how.titleSecond')}</span>
        </h2>

        <ul className="how-grid">
          {PRINCIPLES.map(icon => (
            <li key={icon} className="how-card">
              <span className="how-card__icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                  {ICONS[icon]}
                </svg>
              </span>
              <h3 className="how-card__title">{t(`home.how.principles.${icon}.title`)}</h3>
              <p className="how-card__text">{t(`home.how.principles.${icon}.text`)}</p>
            </li>
          ))}
        </ul>

        <div className="tools">
          <h3 className="tools__title">{t('home.how.toolsTitle')}</h3>
          <ul className="tools__list">
            {TOOLS.map(t => (
              <li key={t.name} className="tools__item">
                <svg width="22" height="22" viewBox="0 0 24 24" fill={`#${t.icon.hex}`} aria-hidden="true" focusable="false">
                  <path d={t.icon.path} />
                </svg>
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
