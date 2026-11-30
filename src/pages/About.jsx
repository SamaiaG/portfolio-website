import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BaseSectionTag from '../components/BaseSectionTag'
import FadeIn from '../components/FadeIn'
import BackButton from '../components/BackButton'
import Button from '../components/Button'
import './about.css'

const principles = [
  {
    title: 'Never stop learning',
    body: 'Languages, inline skating, sourdough: everything I learn moves me forward, and keeps me curious in a fast-moving field.',
  },
  {
    title: 'Listen and empathize',
    body: 'Real understanding starts with listening. Seeing through someone else\'s eyes leads to better connections and better solutions.',
  },
  {
    title: 'Be flexible to changes',
    body: 'Plans change. I meet change calmly and with an open mind, and treat challenges as chances to grow.',
  },
  {
    title: 'Do good out of what you have',
    body: 'Great work doesn\'t need perfect tools. Curiosity, flexibility and empathy can turn limits into results.',
  },
]

const CV_URL = 'https://drive.google.com/file/d/1EgJ6MqRQmT7_guZtThFwSn7cDFkXl-4Y/view'

/* My path. Every field except text is optional:
   years, title, tags, image (+ imageAlt), tone ('pink').
   A pink card is an in-between step. */
const path = [
  {
    years: '2015 – 2018',
    title: 'Applied Informatics',
    text: 'A field that challenged me and pushed me beyond my comfort zone, showing me that I can learn anything, one step at a time.',
  },
  {
    years: 'In between',
    title: 'Moving to Germany',
    text: 'Getting to know a new country and finding my path through learning.',
    tags: ['German courses', 'QA', 'Python basics'],
    tone: 'pink',
  },
  {
    years: 'Sept 2023 – March 2024',
    title: 'Software development internship',
    text: 'Front-end work at adesso SE, and my first steps into UX. It showed me my place in a product team: right between users and developers.',
  },
  {
    title: 'Learning UX',
    text: 'Learning UX/UI design and research through courses, exchanging experiences with other designers, and above all by doing.',
  },
  {
    years: 'Now',
    title: 'Freelance UX designer',
    text: 'Designing and building products and experiences that feel warm, clear and easy to use.',
  },
]

/* On my shelf */
/* every skill from the home page strip (src/components/Skills.jsx), plus JavaScript and Vue.js.
   tone: green = methods, red = design tools, blue = code (mixed on purpose) */
const skills = [
  { label: 'UX Research',      tone: 'green' },
  { label: 'Figma',            tone: 'red' },
  { label: 'UX Design',        tone: 'green' },
  { label: 'HTML',             tone: 'blue' },
  { label: 'CSS',              tone: 'blue' },
  { label: 'UI Design',        tone: 'green' },
  { label: 'Webflow',          tone: 'red' },
  { label: 'Wireframing',      tone: 'green' },
  { label: 'Prototyping',      tone: 'green' },
  { label: 'JavaScript',       tone: 'blue' },
  { label: 'User Testing',     tone: 'green' },
  { label: 'Framer',           tone: 'red' },
  { label: 'Design Systems',   tone: 'green' },
  { label: 'Vue.js',           tone: 'blue' },
  { label: 'Systems Thinking', tone: 'green' },
]

const languages = [
  { lang: 'Romanian', level: 'Native' },
  { lang: 'Russian',  level: 'C1' },
  { lang: 'German',   level: 'C1' },
  { lang: 'English',  level: 'B2' },
]

/* Off the clock */
const hobbies = [
  { label: 'CSS Illustrations', to: '/explorations' },
  { label: 'Photography',       href: 'https://unsplash.com/@samy_96g' },
]

export default function About() {
  usePageTitle('About · Samaia Gahramanov')

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <main className="about-main">

        {/* ── Hero: one frame, text left, photo right ── */}
        <section className="container about-hero-section" data-hides-say-hello>
          <BackButton className="about-back" />
          <FadeIn className="about-hero-fade">
            <div className="about-hero-frame">
              <div className="about-hero-left">
                <h1 className="about-hero-name">
                  Samaia <em>Gahramanov</em>
                </h1>
                <span className="about-hero-location">COLOGNE, GERMANY</span>
                <p className="about-hero-desc">
                  I'm a UX/UI Designer with a background in Applied Informatics, driven by curiosity
                  about how people experience digital products. My path into UX wasn't straightforward,
                  but exploring different roles helped me develop a thoughtful, user-centered way of designing.
                </p>
                <div className="about-hero-ctas">
                  <Button variant="primary" href={CV_URL} target="_blank" rel="noopener">
                    View CV<span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                  </Button>
                  <Link to="/contact" className="sg-btn sg-btn--secondary">Say hello</Link>
                </div>
              </div>
              {/* arch frame: cream mat, thin outline, offset pink block behind */}
              <div className="about-hero-photo">
                <div className="about-arch">
                  <img src="/assets/my-photo2.png" alt="Samaia Gahramanov" />
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* ── My path: the steps in one row ── */}
        <FadeIn>
        <section className="container about-path-section" aria-labelledby="about-path-h">
          <h2 id="about-path-h" className="sr-only">My path</h2>
          <BaseSectionTag label="My path" style={{ marginBottom: '40px' }} />

          <ol className="about-path" style={{ '--steps': path.length }}>
            {path.map((step, i) => (
              <li key={i} className={`about-step${step.tone ? ` about-step--${step.tone}` : ''}`}>
                {step.years && <p className="about-step__years">{step.years}</p>}
                <div className="about-step__body">
                  {step.title && <h3 className="about-step__title">{step.title}</h3>}
                  <p className="about-step__text">{step.text}</p>
                  {step.tags && (
                    <ul className="about-step__tags">
                      {step.tags.map(t => <li key={t}>{t}</li>)}
                    </ul>
                  )}
                  {step.image && <img className="about-step__img" src={step.image} alt={step.imageAlt ?? ''} loading="lazy" />}
                </div>
              </li>
            ))}
          </ol>
        </section>
        </FadeIn>

        {/* ── My Approach ── */}
        <FadeIn>
        <section className="container about-approach-section" style={{ padding: '80px 0' }}>

          <BaseSectionTag label="My approach" style={{ marginBottom: '40px' }} />

          <div className="about-approach-grid">
            {principles.map((p, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: 'var(--color-accent-light)',
                  borderRadius: '20px',
                  border: '1px solid var(--color-border)',
                  padding: '32px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 500,
                  fontSize: '1.6rem',
                  color: 'var(--color-text)',
                  margin: 0,
                  lineHeight: 1.3,
                }}>
                  {p.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.2rem',
                  lineHeight: 1.75,
                  color: 'var(--color-text-muted)',
                  margin: 0,
                }}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>

        </section>
        </FadeIn>

        {/* ── The shelf: skills | languages and hobbies ── */}
        <FadeIn>
        <section className="container about-shelf-section" aria-label="Skills, languages and hobbies">
          <div className="about-shelf">
            <p className="about-shelf__subtitle">On my shelf</p>

            <div className="about-shelf__col">

              <h2 id="skills" className="about-shelf__label">Skills</h2>
              <ul className="about-chips">
                {skills.map(t => <li key={t.label} className={`about-chip about-chip--${t.tone}`}>{t.label}</li>)}
              </ul>
            </div>

            <div className="about-shelf__col">
              <h2 id="languages" className="about-shelf__label">Languages</h2>
              <ul className="about-chips about-chips--langs">
                {languages.map(({ lang, level }) => (
                  <li key={lang} className="about-chip">
                    {lang} <span className="about-chip__level">{level}</span>
                  </li>
                ))}
              </ul>

              <p id="hobbies" className="about-shelf__text">
                Outside of UX, I explore ideas through travel, photography, and building small
                HTML/CSS illustrations — an exercise in observation, patience, and creativity
                that keeps my eye sharp.
              </p>
              <ul className="about-hobbies">
                {hobbies.map(h => (
                  <li key={h.label}>
                    {h.to ? (
                      <Link to={h.to} className="about-hobby">
                        {h.label}
                      </Link>
                    ) : (
                      <a href={h.href} target="_blank" rel="noopener" className="about-hobby">
                        {h.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </section>
        </FadeIn>

      </main>

      <FadeIn><Footer /></FadeIn>
    </div>
  )
}
