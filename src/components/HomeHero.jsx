// Home hero, "corners" layout: the illustration of the girl at her laptop in
// the centre column, standing on the bottom of the hero; the text in the four
// corners around her (src/pages/home.css). Phones: one column, illustration
// on top, the buttons at the bottom of the screen.
// The illustration is a standalone page (public/assets/hero-girl/, transparent
// background), embedded as decoration: hidden from screen readers and out of
// the tab order. Only its container is styled here, never its drawing.
// The iframe only gets mouse events while the cursor is over it, so the hero
// sends the cursor position from the rest of the page to it (at most once a
// frame), in the iframe's own coordinates; its eyes.js makes her look there.
import { useEffect, useRef } from 'react'
import { useT } from '../i18n'
import LangLink from '../i18n/LangLink'

function Available() {
  const t = useT()
  return (
    <p className="home-hero__available">
      <span className="home-hero__dot" aria-hidden="true" />
      {t('home.hero.available')}
    </p>
  )
}

export default function HomeHero() {
  const t = useT()
  const frameRef = useRef(null)

  useEffect(() => {
    let raf = 0
    let last = null
    const send = () => {
      raf = 0
      const iframe = frameRef.current
      if (!iframe?.contentWindow || !last) return
      const rect = iframe.getBoundingClientRect()
      iframe.contentWindow.postMessage(
        { type: 'sg-pointer', x: last.x - rect.left, y: last.y - rect.top },
        window.location.origin,
      )
    }
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      // Over the illustration the iframe gets the events itself
      if (e.target === frameRef.current) return
      last = { x: e.clientX, y: e.clientY }
      if (!raf) raf = requestAnimationFrame(send)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="container home-hero__grid">
        <h1 id="home-hero-title" className="home-hero__title hero-enter">
          {t('home.hero.title')}
        </h1>

        <div className="home-hero__lead hero-enter">
          {/* two lines, broken at the "|" */}
          <p className="home-hero__lead-text">
            <span>{t('home.hero.leadLine1')}</span>{' '}
            <span>{t('home.hero.leadLine2')}</span>
          </p>
          <p className="home-hero__tag">{t('home.hero.location')}</p>
        </div>

        <div className="home-hero__figure">
          <iframe
            ref={frameRef}
            src="/assets/hero-girl/index.html"
            title={t('home.hero.illustrationTitle')}
            aria-hidden="true"
            tabIndex={-1}
          />
        </div>

        <div className="home-hero__status hero-enter">
          <Available />
          <p>{t('home.hero.status')}</p>
        </div>

        <div className="home-hero__buttons hero-enter">
          <a className="btn btn-primary" href="#work">{t('home.hero.seeWork')}</a>
          <LangLink className="btn btn-secondary" to="/contact">{t('common.sendMessage')}</LangLink>
        </div>
      </div>
    </section>
  )
}
