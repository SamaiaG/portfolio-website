import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FadeIn from '../components/FadeIn'
import BackButton from '../components/BackButton'
import './explorations.css'

const REPO = 'https://github.com/SamaiaG/css-fun/tree/main'
const LIVE = 'https://samaiag.github.io/css-fun'

/* The sketchbook: HTML/CSS illustrations.
   folder = the folder name in the css-fun repository (live page + code). */
const illustrations = [
  { title: 'Flower pot',              folder: 'flower pot' },
  { title: 'My Duolingo avatar',      folder: 'duolingoavatar' },
  { title: 'Rabbit in the hat',       folder: 'rabbit' },
  { title: 'Girl',                    folder: 'girl_moved' },
  { title: 'Graduating girl',         folder: 'scene_1' }, /* small girl -> graduating, on a loop */
  { title: 'A cute shark',            folder: 'shark' },
  { title: 'Anxiety',                 folder: 'anxiety' },
  { title: 'Me at 6 drawing sunsets', folder: 'sunset' },
  { title: 'Superman',                folder: 'superman' },
  { title: 'GitHub',                  folder: 'githubLogo' },
]

function ExternalLink({ href, children }) {
  return (
    <a className="xp-link" href={href} target="_blank" rel="noopener">
      {children}
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17L17 7M17 7H8M17 7v9" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

function IllustrationCard({ title, folder }) {
  const path = encodeURIComponent(folder)
  return (
    <li className="xp-card">
      {/* live preview: decoration (the card's title link names it), so hidden
          from screen readers and out of the tab order */}
      <div className="xp-card__art" aria-hidden="true">
        <iframe src={`${LIVE}/${path}/index.html`} title={title} loading="lazy" tabIndex={-1} />
      </div>
      <div className="xp-card__body">
        {/* the title is the link to the code; the arrow appears on hover
            and shows a "View on GitHub" tooltip */}
        <h3 className="xp-card__title">
          <a className="xp-card__link" href={`${REPO}/${path}`} target="_blank" rel="noopener">
            <span>{title}</span>
            <span className="sr-only">: view on GitHub (opens in a new tab)</span>
            <span className="xp-card__arrow" aria-hidden="true" data-tip="View on GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </span>
          </a>
        </h3>
      </div>
    </li>
  )
}

export default function Explorations() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <main id="main" tabIndex={-1} className="container xp-page">

        {/* Back stays still (like on About and Contact); the rest fades in */}
        <BackButton />

        {/* Header */}
        <FadeIn>
          <header className="xp-head">
            <h1 className="xp-title">
              Coding <em>explorations</em>
            </h1>
            <p className="xp-intro">
              Here's a fun collection of my CSS illustrations! I create these whenever I'm feeling tired,
              using them as a way to unwind. Some are inspired by other artists, while others come straight
              from my imagination or everyday life. Enjoy exploring a few of my colorful creations!
            </p>
          </header>
        </FadeIn>

        {/* The sketchbook: HTML/CSS illustrations */}
        <FadeIn delay={0.05}>
          <section className="xp-section" aria-labelledby="xp-sketchbook">
            <h2 id="xp-sketchbook" className="xp-subtitle">The sketchbook</h2>
            <ul className="xp-grid">
              {illustrations.map(item => <IllustrationCard key={item.folder} {...item} />)}
            </ul>
          </section>
        </FadeIn>

        {/* Pick Perfect */}
        <FadeIn>
          <section className="xp-section xp-section--next" aria-labelledby="xp-practical">
            <h2 id="xp-practical" className="xp-subtitle">When curiosity gets practical</h2>
            <article className="xp-feature">
              <div className="xp-feature__img">
                <img src="/assets/pickperfect.webp" alt="PickPerfect: the app's main screen" width="1902" height="881" loading="lazy" />
              </div>
              <div className="xp-feature__body">
                <h3 className="xp-feature__title">PickPerfect</h3>
                <p>
                  While these illustrations are how I unwind, sometimes my curiosity leads me to build
                  something more functional.
                </p>
                <p>
                  <strong>PickPerfect</strong> was born out of a personal struggle with decision-making —
                  those small but frequent choices like picking a gift or deciding what to eat. This tool
                  simplifies the process by introducing an element of chance while keeping the user in control.
                </p>
                <p>
                  Creating this project allowed me to push my coding skills beyond static illustrations to
                  build a tool I actually needed. By designing it in <strong>Figma</strong> and developing it
                  with <strong>Vue.js</strong>, I challenged myself to bridge the gap between user experience
                  and technical implementation.
                </p>
                <ExternalLink href="https://samaiag.github.io/the-pick/">See how it works</ExternalLink>
              </div>
            </article>
          </section>
        </FadeIn>
      </main>

      <FadeIn><Footer /></FadeIn>
    </div>
  )
}
