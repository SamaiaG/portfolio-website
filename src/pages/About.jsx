import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BaseSectionTag from '../components/BaseSectionTag'
import FadeIn from '../components/FadeIn'
import BackButton from '../components/BackButton'
import Button from '../components/Button'
import ExternalArrow from '../components/ExternalArrow'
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

const CV_URL = 'https://drive.google.com/file/d/15ZE4HZh9XWTJM0cPTBPSFiK9_RGdxbqe/view?usp=sharing'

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

/* On my shelf: two shelves of books. To change a skill, edit this array.
   name: not shown, it's the shelf's name for screen readers.
   bg / fg: book and title colour (books keep their colours in dark mode),
   h: height in px at desktop size (scaled down on small screens),
   light: cream book, gets a border. */
const CREAM = '#F5EFE4'
const shelves = [
  { name: 'Design and research', books: [
    { title: 'Figma',                    bg: '#8C4A4A', fg: '#FFF8EE', h: 150 },
    { title: 'Prototyping',              bg: '#7F9583', fg: '#FFF8EE', h: 168 },
    { title: 'Wireframing',              bg: '#E0B83A', fg: '#3B2A10', h: 160 },
    { title: 'Design systems',           bg: '#3E5C86', fg: '#FFF8EE', h: 182 },
    { title: 'UX research',              bg: '#C98B6B', fg: '#2E2420', h: 160 },
    { title: 'Usability testing',        bg: '#8C4A4A', fg: '#FFF8EE', h: 184 },
    { title: 'Information architecture', bg: CREAM,     fg: '#2E2420', h: 196, light: true },
  ] },
  { name: 'Build and tools', books: [
    { title: 'Webflow',     bg: '#8C4A4A', fg: '#FFF8EE', h: 146 },
    { title: 'Framer',      bg: '#C98B6B', fg: '#2E2420', h: 140 },
    { title: 'Notion',      bg: CREAM,     fg: '#2E2420', h: 138, light: true },
    { title: 'Miro',        bg: '#E0B83A', fg: '#3B2A10', h: 124 },
    { title: 'HTML',        bg: '#3E5C86', fg: '#FFF8EE', h: 132 },
    { title: 'CSS',         bg: '#E0B83A', fg: '#3B2A10', h: 126 },
    { title: 'JavaScript',  bg: '#7F9583', fg: '#FFF8EE', h: 158 },
    { title: 'Git/GitHub',  bg: '#3E5C86', fg: '#FFF8EE', h: 156 },
    { title: 'Claude Code', bg: '#7F9583', fg: '#FFF8EE', h: 164 },
  ] },
]

/* 2 × 2: Romanian, German / Russian, English */
const languages = [
  { lang: 'Romanian', level: 'Native' },
  { lang: 'German',   level: 'C1' },
  { lang: 'Russian',  level: 'C1' },
  { lang: 'English',  level: 'B2' },
]

/* Outside of UX: link cards with a small picture */
const hobbies = [
  { label: 'CSS illustrations', to: '/explorations', a11y: 'CSS illustrations, opens Explorations',
    img: '/assets/css-cat-thumb.webp', w: 640, h: 320, pos: 'right center' }, /* the cat peeks in from the right */
  { label: 'Photography', href: 'https://unsplash.com/@samy_96g', a11y: 'Photography, opens my Unsplash profile in a new tab',
    img: '/assets/photography-thumb.webp', w: 680, h: 328 },
]

function HobbyCard({ h }) {
  const inner = (
    <>
      <span className="about-card__thumb">
        <img src={h.img} alt="" width={h.w} height={h.h} loading="lazy"
             style={h.pos ? { objectPosition: h.pos } : undefined} />
      </span>
      <span className="about-card__row">
        <span className="about-card__title">{h.label}</span>
        <span className="about-card__arrow" aria-hidden="true">→</span>
      </span>
    </>
  )
  return h.to
    ? <Link to={h.to} className="about-card" aria-label={h.a11y}>{inner}</Link>
    : <a href={h.href} target="_blank" rel="noopener" className="about-card" aria-label={h.a11y}>{inner}</a>
}

export default function About() {

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <main id="main" tabIndex={-1} className="about-main">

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
                    View CV<ExternalArrow /><span className="sr-only"> (PDF, opens in a new tab)</span>
                  </Button>
                  <Link to="/contact" className="sg-btn sg-btn--secondary">Say hello</Link>
                </div>
              </div>
              {/* arch frame: cream mat, thin outline, offset pink block behind */}
              <div className="about-hero-photo">
                <div className="about-arch">
                  <img src="/assets/myphoto-denoised.webp" alt="Samaia Gahramanov" width="900" height="889" />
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

        {/* ── On my shelf: a bookshelf of skills | languages and outside of UX ── */}
        <FadeIn>
        <section className="container about-shelf-section" aria-label="Skills, languages and hobbies">
          <div className="about-shelf">
            <p className="about-shelf__subtitle">On my shelf</p>

            <div className="about-shelf__col about-shelf__col--books">
              <h2 id="skills" className="about-shelf__label">Skills</h2>
              <div className="bookshelf">
                {shelves.map(shelf => (
                  <div key={shelf.name} className="bookshelf__shelf">
                    <ul className="bookshelf__books" aria-label={shelf.name}>
                      {shelf.books.map(b => (
                        <li key={b.title}
                            className={`book${b.h >= 150 ? ' book--wide' : ''}${b.light ? ' book--light' : ''}`}
                            style={{ '--book-bg': b.bg, '--book-fg': b.fg, '--book-h': b.h }}>
                          <span className="book__title">{b.title}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bookshelf__plank" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>

            <div className="about-shelf__col about-shelf__col--side">
              <h2 id="languages" className="about-shelf__label">Languages</h2>
              <ul className="about-langs">
                {languages.map(({ lang, level }) => (
                  <li key={lang} className="about-lang">
                    <span>{lang}</span> <span className="about-lang__level">{level}</span>
                  </li>
                ))}
              </ul>

              <h2 id="hobbies" className="about-shelf__label about-shelf__label--gap">Outside of UX</h2>
              <p className="about-shelf__text">
                Outside of UX, I explore ideas through travel, photography, and building small
                HTML/CSS illustrations — an exercise in observation, patience, and creativity
                that keeps my eye sharp.
              </p>
              <ul className="about-cards">
                {hobbies.map(h => <li key={h.label}><HobbyCard h={h} /></li>)}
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
