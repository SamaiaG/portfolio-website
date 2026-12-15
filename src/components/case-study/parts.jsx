/* Building blocks shared by the case study pages (DecisionLed.jsx) and
   elsewhere: images with srcset, the back link
   and the phone recordings. Styles: case-study.css. */
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { useT } from '../../i18n'
import LangLink from '../../i18n/LangLink'
import { trapFocus } from '../trapFocus'
import { sizeOf, responsive } from '../images'
import './case-study.css'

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

/* "← All work": back to the Work page */
export function BackLink() {
  const t = useT()
  return (
    <LangLink to="/work" className="cs-back">
      <span aria-hidden="true">←</span> {t('caseStudy.allWork')}
    </LangLink>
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
