// Mobile splash on the home page: the SG tile, name and role, then the tile
// flies into the header logo while the page shows through (1.3s in all).
// Only on phones (< 768px), on the first visit of a browser session, and
// never with reduced motion. The page renders underneath from the start; the
// splash is a decorative overlay (aria-hidden), and a tap, click or key skips
// it. While it shows, <html> has .sg-splash: it holds the hero's rise
// animation until 900ms and hides the header tile the splash tile lands on
// (src/components/splash.css).
// The page's HTML is prerendered, so the splash has to be there before any
// JavaScript runs: a script in index.html's <head> makes the same check and
// adds .sg-splash at once (window.__sgIntroAt: when). The splash markup is
// in the prerendered HTML too, shown only while <html> has .sg-splash; the
// timings count from that first moment.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useT } from '../i18n'
import './splash.css'

const KEY = 'sg-intro-seen'
const EASE = 'cubic-bezier(.2,.7,.2,1)'
const MOVE_AT = 900   // the tile starts moving to the header
const END_AT = 1300   // the overlay is removed
const SKIP_MS = 150

function shouldShow() {
  if (typeof window === 'undefined') return false
  if (!window.matchMedia('(max-width: 767.98px)').matches) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return window.sessionStorage.getItem(KEY) == null
  } catch {
    return false  // no storage: skip the splash
  }
}

function markSeen() {
  try { window.sessionStorage.setItem(KEY, '1') } catch { /* nothing to do */ }
}

export default function Splash() {
  const t = useT()
  // null: not decided yet (at build time and on the first render in the
  // browser, so both match): the markup is there, hidden by CSS
  const [show, setShow] = useState(null)
  const rootRef = useRef(null)
  const bgRef = useRef(null)
  const tileRef = useRef(null)
  const textRef = useRef(null)

  // before the first paint: show or remove it
  useLayoutEffect(() => {
    const decided = shouldShow()
    if (!decided) document.documentElement.classList.remove('sg-splash')
    // eslint-disable-next-line react-hooks/set-state-in-effect -- decided in the browser only, after hydration
    setShow(decided)
  }, [])

  // hold the hero animation and lock scrolling
  useLayoutEffect(() => {
    if (!show) return
    const html = document.documentElement
    html.classList.add('sg-splash')
    const overflow = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.classList.remove('sg-splash', 'sg-splash--leaving')
      html.style.overflow = overflow
    }
  }, [show])

  useEffect(() => {
    if (!show) return
    const html = document.documentElement
    const timers = []
    let done = false

    const finish = () => {
      if (done) return
      done = true
      markSeen()
      setShow(false)
    }

    // 900ms: the hero rises, the name fades, the tile flies to the header
    const move = () => {
      html.classList.add('sg-splash--leaving')  // releases the hero animation
      const dur = END_AT - MOVE_AT
      const opts = { duration: dur, easing: EASE, fill: 'forwards' }
      textRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { ...opts, duration: dur / 2 })
      bgRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], opts)
      const tile = tileRef.current
      const target = document.querySelector('.nav__brand .logo-tile')
      if (tile && target) {
        // FLIP: from where the tile is to the header tile's box (centre to
        // centre, as the tile scales around its centre)
        const from = tile.getBoundingClientRect()
        const to = target.getBoundingClientRect()
        const dx = to.left + to.width / 2 - (from.left + from.width / 2)
        const dy = to.top + to.height / 2 - (from.top + from.height / 2)
        const s = to.width / from.width
        tile.animate(
          [{ transform: 'translate(0, 0) scale(1)' }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }],
          opts,
        )
      } else {
        tile?.animate([{ opacity: 1 }, { opacity: 0 }], opts)
      }
    }

    // any tap, click or key: fade everything out at once
    const skip = () => {
      if (done) return
      timers.forEach(clearTimeout)
      html.classList.add('sg-splash--leaving')
      rootRef.current?.getAnimations({ subtree: true }).forEach(a => a.pause())
      rootRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: SKIP_MS, easing: EASE, fill: 'forwards' })
      timers.push(setTimeout(finish, SKIP_MS))
    }

    // already showing since index.html's script (the page was loading)?
    // Then it moves on sooner, but always with the whole fly-out.
    const shownFor = window.__sgIntroAt != null ? performance.now() - window.__sgIntroAt : 0
    const moveAt = Math.max(0, MOVE_AT - shownFor)
    timers.push(setTimeout(move, moveAt), setTimeout(finish, moveAt + END_AT - MOVE_AT))
    window.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
    }
  }, [show])

  if (show === false) return null
  return (
    <div className="splash" ref={rootRef} aria-hidden="true">
      <div className="splash__bg" ref={bgRef} />
      <div className="splash__center">
        <span className="splash__tile" ref={tileRef}>{t('common.logoInitials')}</span>
        <div className="splash__text" ref={textRef}>
          <p className="splash__name">{t('common.brandName')}</p>
          <p className="splash__role">{t('splash.role')}</p>
        </div>
      </div>
    </div>
  )
}
