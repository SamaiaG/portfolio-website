import Button from './Button'

import links from '../data/links.json'
const CV_URL = links.cv // shared: src/data/links.json

export default function HomeIntro() {
  return (
    <section className="container home-intro" aria-labelledby="home-intro-title">
      <p className="home-intro__eyebrow">UX/UI designer | Cologne, Germany</p>
      <h1 id="home-intro-title" className="home-intro__title">
        Hi, I'm <em> Samaia</em>.
      </h1>
      <p className="home-intro__text">
        A UX/UI Designer shaping clarity into complex,<br className="home-intro__br" />
        {' '}structured and trust-sensitive interfaces.
      </p>
      <div className="home-intro__buttons">
        <Button variant="primary" href="/work">See my work</Button>
        <Button variant="secondary" href={CV_URL} target="_blank" rel="noopener" track="cv-home">
          View CV<span className="sr-only"> (PDF, opens in a new tab)</span>
        </Button>
      </div>
    </section>
  )
}
