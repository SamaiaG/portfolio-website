/* Shared building blocks for every case study page.
   The page template (src/pages/ProjectPage.jsx) picks one pattern per section. */
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { useT } from '../../i18n'
import LangLink from '../../i18n/LangLink'
import ImageLightbox from '../ImageLightbox'
import { trapFocus } from '../trapFocus'
import ExternalArrow from '../ExternalArrow'
import MetaParts from '../MetaParts'
import WorkCard from '../WorkCard'
import { sizeOf, responsive } from '../images'
import './case-study.css'

/* ── helpers ─────────────────────────────────────────────── */
const list = v => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean)

/* <img> with width/height from public/assets (no layout shift) and, for
   images with smaller copies, srcset. sizes: how wide it is shown
   (src/components/images.js). Lazy unless eager (the first screen). */
export function Img({ src, alt, eager = false, sizes = '100vw', ...rest }) {
  const s = sizeOf(src)
  return (
    <img
      {...responsive(src, sizes, !eager)}
      src={src}
      alt={alt}
      width={s?.[0]}
      height={s?.[1]}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...rest}
    />
  )
}

/* "(opens in a new tab)" for screen readers */
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

/* ── Hero ─────────────────────────────────────────────────── */

/* Hero (first screen): back link, meta line, h1, intro, the main link
   (live site / game / prototype) and the facts on the left; the hero image
   in a tile on the right, linking to the same place.
   cta: { label, href } or null. facts: [{ label, value, href? }] */
export function CsHero({ meta, title, intro, cta, facts, image, imageAlt }) {
  const tileImage = image && <Img src={image} alt={imageAlt} eager fetchPriority="high" sizes="(min-width: 1440px) 540px, (min-width: 768px) 40vw, calc(100vw - 100px)" />
  return (
    <header className="cs-hero">
      <div className="container cs-hero__grid">
        <div className="cs-hero__text">
          <div className="cs-hero__back hero-enter"><BackLink /></div>
          {meta?.length > 0 && <p className="cs-hero__meta hero-enter"><MetaParts parts={meta} /></p>}
          <h1 className="cs-h1 hero-enter">{title}</h1>
          {intro && <p className="cs-intro hero-enter">{intro}</p>}
          {cta && (
            <div className="cs-hero__cta hero-enter">
              <a className="btn btn-primary" href={cta.href} target="_blank" rel="noopener">
                {cta.label}<ExternalArrow /><NewTab />
              </a>
            </div>
          )}
          {facts.length > 0 && (
            <dl className="cs-facts hero-enter">
              {facts.map(f => (
                <div key={f.label} className="cs-fact">
                  <dt>{f.label}</dt>
                  <dd>
                    {f.href ? (
                      <a className="cs-fact__link" href={f.href} target="_blank" rel="noopener">
                        {f.value}{'\u00a0'}<ExternalArrow /><NewTab />
                      </a>
                    ) : f.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {image && (
          cta ? (
            <a className="cs-hero__tile hero-enter hero-enter--image" href={cta.href} target="_blank" rel="noopener">
              {tileImage}<NewTab />
            </a>
          ) : (
            <div className="cs-hero__tile hero-enter hero-enter--image">{tileImage}</div>
          )
        )}
      </div>
    </header>
  )
}

/* Project summary (second screen): a one-line takeaway in the heading and
   four cards. items: [{ label, text }] */
export function ProjectSummary({ takeaway, items }) {
  const cards = items.filter(c => c.text)
  if (!cards.length) return null
  return (
    <section className="cs-summary" aria-labelledby="cs-summary-title">
      <div className="container">
        <h2 id="cs-summary-title" className="cs-summary__title">
          Project summary.
          {takeaway && <span className="cs-summary__title-second"> {takeaway}</span>}
        </h2>
        <ul className="cs-summary__grid">
          {cards.map(c => (
            <li key={c.label} className="cs-summary__card">
              <h3 className="cs-summary__label">{c.label}</h3>
              <p className="cs-summary__text">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
export function BackLink() {
  const t = useT()
  return (
    <LangLink to="/work" className="cs-back">
      <span aria-hidden="true">←</span> {t('caseStudy.allWork')}
    </LangLink>
  )
}


/* ── Table of contents: chapters, the current one highlighted ── */
export function Toc({ chapters }) {
  const [active, setActive] = useState(chapters[0]?.id)
  useEffect(() => {
    // the active chapter is the last one whose opener has crossed a line
    // 30% down the screen
    let frame = 0
    const update = () => {
      frame = 0
      let current = chapters[0]?.id
      for (const c of chapters) {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.3) current = c.id
      }
      setActive(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [chapters])

  return (
    <nav className="cs-toc" aria-labelledby="cs-toc-label">
      <p id="cs-toc-label" className="cs-toc__label">On this page</p>
      <ol className="cs-toc__list">
        {chapters.map(c => (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              className={c.id === active ? 'is-active' : undefined}
              aria-current={c.id === active ? 'location' : undefined}
            >
              {c.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* ── Section anatomy ─────────────────────────────────────── */
/* chapter: the chapter label shown above the first section of a chapter */
export function CsSection({ id, chapter, chapterId, title, children }) {
  const section = (
    <section id={id} className={`cs-section${chapter ? ' cs-section--first' : ''}`} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="cs-h2">{title}</h2>
      <div className="cs-content">{children}</div>
    </section>
  )
  if (!chapter) return section
  return (
    <div id={chapterId} className="cs-chapter">
      <p className="cs-chapter__label">{chapter}</p>
      {section}
    </div>
  )
}

export function Prose({ children }) {
  return <div className="cs-prose">{children}</div>
}

/* A highlighted statement (not a quote from someone).
   tint: rose background instead of the card colour */
export function Callout({ children, tint = false }) {
  return <p className={`cs-callout${tint ? ' cs-callout--tint' : ''}`}>{children}</p>
}

/* "How might we" question: small label, then a rose callout */
export function HmwCard({ text }) {
  if (!text) return null
  return (
    <div className="cs-hmw">
      <p className="cs-small-label">How might we</p>
      <Callout tint>{text}</Callout>
    </div>
  )
}

/* Overview paragraph + goal card side by side (they wrap together) */
export function OverviewWithGoal({ children, goal, responsibilities }) {
  return (
    <div className="cs-overview">
      <div className="cs-overview__text">{children}</div>
      {(goal || responsibilities.length > 0) && (
        <aside className="cs-card cs-goal" aria-label="Goal and my role">
          {goal && (
            <>
              <h3 className="cs-small-label">Goal</h3>
              <p className="cs-goal__text">{goal}</p>
            </>
          )}
          {responsibilities.length > 0 && (
            <>
              <h3 className="cs-small-label">My role</h3>
              <ul className="cs-dots">{responsibilities.map((r, i) => <li key={i}>{r}</li>)}</ul>
            </>
          )}
        </aside>
      )}
    </div>
  )
}

/* ── Images ──────────────────────────────────────────────── */
/* Every image: rounded, thin border, shown whole (never scrolls inside).
   zoom: opens in a lightbox, with a "Click to enlarge" pill. */
function Figure({ src, alt, caption, zoom = true, className = '' }) {
  if (!src) return null
  // a span (display: block), so it can sit inside the lightbox's <button>
  const image = (
    <span className="cs-img">
      <Img src={src} alt={alt} />
      {zoom && <span className="cs-img__pill" aria-hidden="true">Click to enlarge</span>}
    </span>
  )
  return (
    <figure className={`cs-figure ${className}`.trim()}>
      {zoom ? (
        <ImageLightbox src={src} alt={alt} triggerStyle={{ borderRadius: '16px', height: 'auto' }}>
          {image}
        </ImageLightbox>
      ) : image}
      {caption && <figcaption className="cs-caption">{caption}</figcaption>}
    </figure>
  )
}

/* Full article width */
export function ImageFull(props) {
  return <Figure {...props} />
}

/* Image grid. items: [{ src, alt, caption }]
   layout: 'two' (2 columns), 'lofi' (2–3 columns), 'mood' (1fr 2fr),
   'mobile' (one row of phone screens, scrolls sideways on small screens) */
export function ImageGrid({ items, layout = 'two', zoom = true, className = '' }) {
  const list = items.filter(i => i?.src)
  if (!list.length) return null
  return (
    <div
      className={`cs-grid cs-grid--${layout}${layout === 'lofi' && (list.length === 3 || list.length > 4) ? ' cs-grid--lofi3' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--n': list.length }}
    >
      {list.map((it, i) => (
        <Figure key={i} src={it.src} alt={it.alt} caption={it.caption} zoom={zoom} className={it.className} />
      ))}
    </div>
  )
}

/* ── Cards ───────────────────────────────────────────────── */
export function CardGrid({ items, className = '' }) {
  return (
    <ul className={`cs-cards ${className}`.trim()}>
      {items.map((c, i) => (
        <li key={i} className="cs-card">
          {c.title && <h3 className="cs-card__title">{c.title}</h3>}
          {c.text && <p className="cs-card__text">{c.text}</p>}
        </li>
      ))}
    </ul>
  )
}

export function PersonaCard({ persona }) {
  const lists = [
    ['Goals', persona.goals],
    ['Frustrations', persona.frustrations],
    ['Behavior', persona.behavior],
  ].filter(([, l]) => l?.length)
  return (
    <li className="cs-card cs-persona">
      <div className="cs-persona__head">
        {/* the name is printed right next to the photo: alt="" so it isn't read twice */}
        {persona.photo && <Img src={persona.photo} alt="" className="cs-persona__photo" />}
        <div>
          <h3 className="cs-card__title">{persona.name}</h3>
          {persona.location && <p className="cs-card__text">{persona.location}</p>}
        </div>
      </div>
      <div className="cs-persona__body">
        {lists.map(([label, items]) => (
          <div key={label}>
            <h4 className="cs-small-label">{label}</h4>
            <ul className="cs-dots">
              {items.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>
        ))}
        {persona.quote && <blockquote className="cs-persona__quote">“{persona.quote}”</blockquote>}
      </div>
    </li>
  )
}

/* Competitor comparison: features (rows) × apps (columns).
   table: { features: [..], apps: [{ name, values: ['yes'|'partial'|'no'], highlight? }], legend? }
   The highlighted column (your product) gets a rose tint.
   On phones the table scrolls sideways inside the card, feature names stay put. */
const MARKS = {
  yes: { mark: '✓', label: 'Yes' },
  partial: { mark: '~', label: 'Partly' },
  no: { mark: '–', label: 'No' },
}
export function CompetitorTable({ table, caption }) {
  const features = table?.features ?? []
  const apps = table?.apps ?? []
  if (!features.length || !apps.length) return null
  const mark = v => table.legend?.[v] ?? MARKS[v]?.mark ?? v
  return (
    <div className="cs-card cs-compare">
      <div className="cs-compare__scroll" role="region" aria-label={caption} tabIndex={0}>
        <table className="cs-compare__table">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Feature</span></th>
              {apps.map(a => (
                <th key={a.name} scope="col" className={a.highlight ? 'is-highlight' : undefined}>{a.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((f, r) => (
              <tr key={f}>
                <th scope="row">{f}</th>
                {apps.map(a => {
                  const v = a.values?.[r] ?? 'no'
                  return (
                    <td key={a.name} className={`cs-compare__cell--${v}${a.highlight ? ' is-highlight' : ''}`}>
                      <span aria-hidden="true">{mark(v)}</span>
                      <span className="sr-only">{MARKS[v]?.label ?? v}</span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cs-compare__legend" aria-hidden="true">
        {Object.keys(MARKS).map(k => (
          <span key={k}><span className={`cs-compare__cell--${k}`}>{mark(k)}</span> {MARKS[k].label}</span>
        ))}
      </p>
    </div>
  )
}

/* Feature spotlight (e.g. "Meet Sido"): the description on top, then the
   image on the left and the points on the right, the same height on wide screens.
   feature: { title, text, points: [{ title, text }], images: [..] | null, alt: [..] }
   showTitle: false when the section heading already says the title.
   Without images, the points use the full width. */
export function FeatureSpotlight({ feature, showTitle = true }) {
  const images = list(feature.images)
  const points = list(feature.points)
  return (
    <div className="cs-feature">
      {showTitle && feature.title && <h3 className="cs-feature__title">{feature.title}</h3>}
      {feature.text && <Prose><p>{feature.text}</p></Prose>}
      {(images.length > 0 || points.length > 0) && (
        <div className={`cs-feature__row${images.length ? '' : ' cs-feature__row--text'}`}>
          {images.length > 0 && (
            <ImageGrid
              layout="one"
              className="cs-feature__media"
              items={images.map((src, i) => ({
                src,
                alt: list(feature.alt)[i] ?? `${feature.title ?? 'Feature'}, screen ${i + 1}`,
              }))}
            />
          )}
          {points.length > 0 && <CardGrid className="cs-cards--points" items={points} />}
        </div>
      )}
    </div>
  )
}

const TILE_TONES = ['rose', 'sage', 'amber']
export function MetricTiles({ items }) {
  return (
    <ul className="cs-metrics">
      {items.map((m, i) => (
        <li key={i} className={`cs-metric cs-metric--${TILE_TONES[i % 3]}`}>
          <span className="cs-metric__value">{m.value}</span>
          <span className="cs-metric__label">{m.label}</span>
        </li>
      ))}
    </ul>
  )
}

/* Refinements as a two-column table: title | what changed */
export function RefinementsTable({ items }) {
  return (
    <dl className="cs-table">
      {items.map((r, i) => (
        <div key={i} className="cs-table__row">
          <dt className="cs-small-label">{r.title}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ReflectionPanel({ items }) {
  return (
    <div className="cs-reflect">
      <ul className="cs-reflect__grid">
        {items.map((r, i) => (
          <li key={i}>
            <h3 className="cs-reflect__title">{r.title}</h3>
            <p className="cs-reflect__text">{r.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Links and media ─────────────────────────────────────── */
export function LinkButtons({ links, className = '' }) {
  if (!links.length) return null
  return (
    <div className={`cs-buttons ${className}`.trim()}>
      {links.map(l => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener" className={`sg-btn sg-btn--${l.variant ?? 'primary'}`}>
          {l.label}<ExternalArrow /><NewTab />
        </a>
      ))}
    </div>
  )
}

export function VideoCard({ src }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  return (
    <div className="cs-video">
      <video
        ref={videoRef}
        src={src}
        loop
        playsInline
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        className={`cs-video__btn${playing ? ' is-playing' : ''}`}
        aria-label={playing ? 'Pause video' : 'Play video'}
        onClick={() => {
          if (playing) videoRef.current.pause()
          else { videoRef.current.play(); setPlaying(true) }
        }}
      >
        {!playing && (
          <span className="cs-video__icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20"><path d="M6 4l12 6-12 6V4z" fill="currentColor" /></svg>
          </span>
        )}
      </button>
    </div>
  )
}

/* Phone recordings in a phone frame, with a caption.
   flows: [{ src, caption, alt }]
   Each video plays only while it's on screen (muted, looping) and pauses when
   it leaves. A play/pause button shows on hover (always while paused); clicking
   the screen opens a larger copy that continues from the same moment.
   With reduced motion nothing plays by itself: the first frame and a play button. */
/* prefers-reduced-motion, as React state: false at build time and during
   hydration (so the prerendered HTML matches), then the browser's value */
const REDUCE = '(prefers-reduced-motion: reduce)'
const useReducedMotion = () => useSyncExternalStore(
  onChange => {
    const mq = window.matchMedia?.(REDUCE)
    mq?.addEventListener('change', onChange)
    return () => mq?.removeEventListener('change', onChange)
  },
  () => Boolean(window.matchMedia?.(REDUCE).matches),
  () => false,
)

const PlayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l12 6-12 6V4z" fill="currentColor" /></svg>
)
const PauseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
    <rect x="5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
    <rect x="11.5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
  </svg>
)

/* inView: play while on screen (the row of phones).
   startAt: start from this second and play right away (the enlarged copy). */
function PhonePlayer({ src, alt, poster, inView = false, startAt, onEnlarge }) {
  const t = useT()
  const ref = useRef(null)
  const still = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const userPaused = useRef(false)  // a video the visitor paused stays paused

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true  // React doesn't always set the muted attribute; autoplay needs it
    if (startAt != null) {
      const start = () => { v.currentTime = startAt; if (!still) v.play().catch(() => {}) }
      if (v.readyState >= 1) start()
      else v.addEventListener('loadedmetadata', start, { once: true })
      return () => v.removeEventListener('loadedmetadata', start)
    }
    if (!inView || still || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { if (!userPaused.current) v.play().catch(() => {}) }
      else v.pause()
    }, { threshold: 0.35 })
    io.observe(v)
    return () => { io.disconnect(); v.pause() }
  }, [inView, startAt, still])

  const toggle = () => {
    const v = ref.current
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}) }
    else { userPaused.current = true; v.pause() }
  }

  return (
    <div className="cs-phone">
      <video
        ref={ref}
        className="cs-phone__screen"
        // #t: Safari shows the first frame as a still with preload="metadata"
        src={still && startAt == null ? `${src}#t=0.001` : src}
        // the first frame as a still, so the phone isn't empty before it plays
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {onEnlarge && (
        <button
          type="button"
          className="cs-phone__enlarge"
          // the name starts with the visible text ("Click to enlarge")
          aria-label={alt ? t('caseStudy.enlargeVideo', { alt }) : t('caseStudy.enlargeVideoNoAlt')}
          onClick={() => onEnlarge(ref.current)}
        >
          <span className="cs-img__pill" aria-hidden="true">{t('caseStudy.clickToEnlarge')}</span>
        </button>
      )}
      <button
        type="button"
        className={`cs-phone__play${playing ? '' : ' is-paused'}`}
        aria-label={playing ? t('caseStudy.pauseVideo') : t('caseStudy.playVideo')}
        onClick={toggle}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <span className="cs-phone__btn cs-phone__btn--action" aria-hidden="true" />
      <span className="cs-phone__btn cs-phone__btn--vol-up" aria-hidden="true" />
      <span className="cs-phone__btn cs-phone__btn--vol-down" aria-hidden="true" />
      <span className="cs-phone__btn cs-phone__btn--power" aria-hidden="true" />
    </div>
  )
}

/* The enlarged video: a bigger phone on the dimmed page.
   Closes with the ✕, Escape or a click outside the phone. */
function VideoLightbox({ flow, startAt, onClose }) {
  const t = useT()
  const closeRef = useRef(null)
  const rootRef = useRef(null)
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = e => {
      if (e.key === 'Escape') onClose()
      else trapFocus(e, rootRef.current)  // Tab stays inside (video controls + close)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])
  return createPortal(
    <div className="cs-vlb" ref={rootRef} onClick={onClose}>
      <div
        className="cs-vlb__box"
        role="dialog"
        aria-modal="true"
        aria-label={flow.caption || flow.alt || t('caseStudy.enlargedVideo')}
        onClick={e => e.stopPropagation()}
      >
        <PhonePlayer src={flow.src} alt={flow.alt} poster={flow.poster} startAt={startAt} />
        {flow.caption && <p className="cs-vlb__caption">{flow.caption}</p>}
      </div>
      <button ref={closeRef} type="button" className="cs-vlb__close" aria-label={t('caseStudy.close')} onClick={onClose}>✕</button>
    </div>,
    document.body
  )
}

export function PhoneFlows({ flows }) {
  const items = list(flows).filter(f => f?.src)
  // open: { index, startAt, video (the small one), wasPlaying }
  const [open, setOpen] = useState(null)
  const close = useCallback(() => {
    if (!open) return
    const { video, wasPlaying, index } = open
    setOpen(null)
    if (wasPlaying) video.play().catch(() => {})
    // focus back on the video that was opened
    requestAnimationFrame(() => document.querySelectorAll('.cs-flows .cs-phone__enlarge')[index]?.focus())
  }, [open])
  if (!items.length) return null

  const enlarge = (index, video) => {
    const wasPlaying = !video.paused
    video.pause()
    setOpen({ index, startAt: video.currentTime, video, wasPlaying })
  }

  return (
    <div className="cs-flows">
      {items.map((f, i) => (
        <figure key={f.src} className="cs-flow">
          <PhonePlayer src={f.src} alt={f.alt} poster={f.poster} inView onEnlarge={video => enlarge(i, video)} />
          {f.caption && <figcaption>{f.caption}</figcaption>}
        </figure>
      ))}
      {open && <VideoLightbox flow={items[open.index]} startAt={open.startAt} onClose={close} />}
    </div>
  )
}

/* ── Next project: the same card as on Home and the Work page (WorkCard) ── */
export function NextProject({ project }) {
  if (!project) return null
  return (
    <section className="cs-next" aria-labelledby="cs-next-title">
      <h2 id="cs-next-title" className="cs-next__label">Next project</h2>
      <ul className="cs-next__list">
        <WorkCard project={project} />
      </ul>
    </section>
  )
}
