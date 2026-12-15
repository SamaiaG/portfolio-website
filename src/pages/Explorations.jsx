// Explorations: the room (a preview linking to /explorations/room), the
// sketchbook of CSS illustrations, PickPerfect, then the compact
// footer (CompactFooter). Styles: src/pages/explorations.css.
import { useEffect, useRef } from 'react'
import { useT } from '../i18n'
import LangLink from '../i18n/LangLink'
import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import MetaParts from '../components/MetaParts'
import imageSizes from '../data/image-sizes.json'
import { responsive } from '../components/images'
import './explorations.css'

const LIVE = 'https://samaiag.github.io/css-fun'
const REPO = 'https://github.com/SamaiaG/css-fun'
const PICK = 'https://samaiag.github.io/the-pick/'

/* static thumbnail (public/assets/explorations/, screenshots of the live
   pages) and folder in the css-fun repository; the title is
   explorations.illustrations.<thumb> in src/i18n/<lang>.json */
const ILLUSTRATIONS = [
  { thumb: 'flower-pot', folder: 'flower pot' },
  { thumb: 'duolingo-avatar', folder: 'duolingoavatar' },
  { thumb: 'rabbit-in-the-hat', folder: 'rabbit' },
  { thumb: 'girl-at-her-desk', folder: 'girl_moved' },
  { thumb: 'graduating-girl', folder: 'scene_1' },
  { thumb: 'cute-shark', folder: 'shark' },
  { thumb: 'anxiety', folder: 'anxiety' },
  { thumb: 'sunset', folder: 'sunset' },
  { thumb: 'superman', folder: 'superman' },
]

function NewTab() {
  const t = useT()
  return <span className="sr-only">{t('common.newTab')}</span>
}

/* The room as a preview: the live room page (the same one RoomHero shows),
   drawn at a desktop size (ROOM_W × ROOM_H; 1200 wide for frames that are
   close to square, e.g. on phones, so the pictures on the left aren't cut)
   and scaled to cover the frame.
   Not interactive here: no pointer events, out of the tab order, hidden
   from screen readers. Its wall text is hidden (a style added to its
   document once it has loaded; same origin). */
const ROOM_W = 1440
const ROOM_W_NARROW = 1200
const ROOM_H = 900
const HIDE_WALL_TEXT = '.wall-intro__text, .hero-intro, .room-hint { visibility: hidden !important; }'

function RoomPreview() {
  const t = useT()
  const boxRef = useRef(null)
  const frameRef = useRef(null)

  // scale the desktop-sized room to cover the frame, centred
  useEffect(() => {
    const box = boxRef.current
    const fit = () => {
      const { width, height } = box.getBoundingClientRect()
      const roomW = width / height < 1.4 ? ROOM_W_NARROW : ROOM_W
      const s = Math.max(width / roomW, height / ROOM_H)
      box.style.setProperty('--room-w', `${roomW}px`)
      box.style.setProperty('--room-scale', s)
    }
    fit()
    // shown once it has its scale (the prerendered page has none yet); a
    // frame later, so it doesn't animate from scale 1 (explorations.css)
    const show = requestAnimationFrame(() => box.classList.add('is-ready'))
    const ro = new ResizeObserver(fit)
    ro.observe(box)
    return () => {
      cancelAnimationFrame(show)
      ro.disconnect()
    }
  }, [])

  const hideWallText = () => {
    try {
      const doc = frameRef.current?.contentDocument
      if (!doc || doc.getElementById('xp-hide-wall-text')) return
      const style = doc.createElement('style')
      style.id = 'xp-hide-wall-text'
      style.textContent = HIDE_WALL_TEXT
      doc.head.appendChild(style)
    } catch {
      // another origin (shouldn't happen): the room shows with its text
    }
  }

  return (
    <div className="xp-room__view" ref={boxRef} aria-hidden="true">
      <iframe
        ref={frameRef}
        className="xp-room__frame"
        src="/assets/girl_current/index.html"
        title={t('explorations.roomPreviewTitle')}
        tabIndex={-1}
        onLoad={hideWallText}
      />
    </div>
  )
}

function IllustrationCard({ thumb, folder }) {
  const t = useT()
  const title = t(`explorations.illustrations.${thumb}`)
  const src = `/assets/explorations/${thumb}.webp`
  const [w, h] = imageSizes[src] ?? []
  return (
    <li className="xp-grid__item">
      <a className="xp-card card-link" href={`${LIVE}/${encodeURIComponent(folder)}/index.html`} target="_blank" rel="noopener" data-goatcounter-click={`css-${thumb}`}>
        <div className="xp-card__image card-link__image">
          <img src={src} alt={t('explorations.illustrationAlt', { title })} width={w} height={h} loading="lazy" />
        </div>
        <div className="xp-card__body">
          <h3 className="xp-card__title">{title}</h3>
          <span className="xp-card__open">{t('explorations.openLive')} <span aria-hidden="true">↗</span><NewTab /></span>
        </div>
      </a>
    </li>
  )
}

export default function Explorations() {
  const t = useT()
  const [pw, ph] = imageSizes['/assets/pickperfect.webp'] ?? [1902, 881]
  return (
    <div className="xp-screen">
      <Navbar />

      <main id="main" tabIndex={-1}>
        {/* 1) Intro + the room */}
        <section className="xp-intro" aria-labelledby="xp-title">
          <div className="container xp-intro__inner">
            <div className="xp-intro__head hero-enter">
              <h1 id="xp-title" className="xp-intro__title">{t('explorations.title')}</h1>
              <p className="xp-intro__text">
                {t('explorations.text')}
              </p>
            </div>

            <div className="xp-room hero-enter hero-enter--image">
              <RoomPreview />
              {/* the whole frame is one link; the card and the button are
                  part of it (on phones they sit below the frame) */}
              <LangLink className="xp-room__link" to="/explorations/room" data-goatcounter-click="room-explorations">
                <span className="xp-room__spacer" />
                <span className="xp-room__card">
                  <span className="xp-room__card-title">{t('explorations.roomTitle')}</span>
                  <span className="xp-room__card-text">{t('explorations.roomText')}</span>
                </span>
                <span className="btn btn-primary xp-room__button">{t('explorations.roomButton')}</span>
              </LangLink>
            </div>
          </div>
        </section>

        {/* 2) The sketchbook */}
        <section className="xp-section xp-section--surface" aria-labelledby="xp-sketchbook">
          <div className="container">
            <div className="xp-section__head">
              <h2 id="xp-sketchbook" className="xp-section__title">
                {t('explorations.sketchbookTitle')}
                <span className="xp-section__title-second"> {t('explorations.sketchbookTitleSecond')}</span>
              </h2>
              <a className="text-link xp-section__link" href={REPO} target="_blank" rel="noopener" data-goatcounter-click="css-github">
                {t('explorations.github')} <span aria-hidden="true">↗</span><NewTab />
              </a>
            </div>
            <ul className="xp-grid">
              {ILLUSTRATIONS.map(item => <IllustrationCard key={item.thumb} {...item} />)}
            </ul>
          </div>
        </section>

        {/* 3) When curiosity gets practical */}
        <section className="xp-section xp-section--tool" aria-labelledby="xp-practical">
          <div className="container">
            <h2 id="xp-practical" className="xp-section__title">
              {t('explorations.startTitle')}
              <span className="xp-section__title-second"> {t('explorations.startTitleSecond')}</span>
            </h2>
            <div className="xp-tool">
              <a className="xp-tool__tile" href={PICK} target="_blank" rel="noopener" data-goatcounter-click="pickperfect-image">
                <img
                  {...responsive('/assets/pickperfect.webp', '(min-width: 1440px) 626px, (min-width: 1024px) 45vw, 78vw', true)}
                  src="/assets/pickperfect.webp"
                  alt={t('explorations.pickAlt')}
                  width={pw}
                  height={ph}
                  loading="lazy"
                  decoding="async"
                />
                <NewTab />
              </a>
              <div className="xp-tool__body">
                <p className="xp-tool__meta meta-row"><MetaParts parts={t('explorations.pickMeta')} /></p>
                <h3 className="xp-tool__title">{t('explorations.pickTitle')}</h3>
                <p className="xp-tool__text">
                  {t('explorations.pickText1')}
                </p>
                <p className="xp-tool__text">
                  {t('explorations.pickText2')}
                </p>
                <a className="btn btn-primary xp-tool__button" href={PICK} target="_blank" rel="noopener" data-goatcounter-click="pickperfect">
                  {t('explorations.pickButton')} <span aria-hidden="true">↗</span><NewTab />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <CompactFooter />
    </div>
  )
}
