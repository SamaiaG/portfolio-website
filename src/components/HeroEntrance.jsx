// Desktop entrance of the home hero (768px and up): one choreography on the
// first visit of a browser session, not a splash. Nothing is covered or
// blocked; only transform and opacity change (src/components/hero-entrance.css):
//   0ms    header fades in (200ms)
//   200ms  headline and buttons rise in (18px, 500ms)
//   280ms  the right column (lead, availability) rises in the same way
//   500ms  the illustration rises in (32px, 600ms)
// Later visits in the session, and reduced motion: everything is simply there.
// While it plays, <html> has .sg-entrance; the illustration's cursor-follow
// (public/assets/hero-girl/js/eyes.js) ignores the cursor until it's gone.
// Shares the session key with the mobile splash (Splash.jsx).
// The page's HTML is prerendered and shows before any JavaScript runs: a
// script in index.html's <head> makes the same check and adds .sg-entrance
// at once, so the entrance starts with the first paint.
import { useLayoutEffect, useState } from 'react'
import './hero-entrance.css'

const KEY = 'sg-intro-seen'
const FALLBACK = 1300  // if animationend never comes (e.g. a hidden tab); the entrance ends at 1100ms

function shouldPlay() {
  if (typeof window === 'undefined') return false
  if (!window.matchMedia('(min-width: 768px)').matches) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return window.sessionStorage.getItem(KEY) == null
  } catch {
    return false  // no storage: no entrance
  }
}

export default function HeroEntrance() {
  const [play] = useState(shouldPlay)

  // before the first paint, so nothing shows before it starts
  useLayoutEffect(() => {
    if (!play) return
    try { window.sessionStorage.setItem(KEY, '1') } catch { /* nothing to do */ }
    const html = document.documentElement
    html.classList.add('sg-entrance')
    const figure = document.querySelector('.home-hero__figure')
    const end = e => {
      if (e && e.target !== figure) return
      html.classList.remove('sg-entrance')
    }
    figure?.addEventListener('animationend', end)
    const timer = setTimeout(end, FALLBACK)
    return () => {
      clearTimeout(timer)
      figure?.removeEventListener('animationend', end)
      html.classList.remove('sg-entrance')
    }
  }, [play])

  return null
}
