// Day / night theme ("the lamp").
// - The choice is stored in localStorage under 'room-theme' ('day' | 'night'),
//   the same key the room illustration uses, so both stay in sync.
// - Night = class "dark" on <html>; theme.css swaps the colour tokens.
// - index.html applies the saved theme before React renders (no flash).
import { useSyncExternalStore } from 'react'

export const THEME_KEY = 'room-theme'

const listeners = new Set()
let fadeTimer

export function getTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'day' || saved === 'night') return saved
  } catch { /* storage blocked: day */ }
  return 'day' // first visit: day, whatever the system setting (the lamp makes it night)
}

function applyTheme(theme, animate) {
  const html = document.documentElement
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (animate && !reduceMotion) {
    // fade colours for ~0.5s, only while switching
    html.classList.add('theme-fading')
    clearTimeout(fadeTimer)
    fadeTimer = setTimeout(() => html.classList.remove('theme-fading'), 600)
  }
  html.classList.toggle('dark', theme === 'night')
  // browser bar colour (index.html)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#1C1613' : '#F6ECDF')
  listeners.forEach(fn => fn())
}

export function setTheme(theme) {
  try { localStorage.setItem(THEME_KEY, theme) } catch { /* not remembered, still applied */ }
  applyTheme(theme, true)
}

export function toggleTheme() {
  setTheme(getTheme() === 'night' ? 'day' : 'night')
}

// The room (an iframe on the home page) writes the same key: follow it.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', e => {
    if (e.key === THEME_KEY && (e.newValue === 'day' || e.newValue === 'night')) {
      applyTheme(e.newValue, true)
    }
  })
}

function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme)
}
