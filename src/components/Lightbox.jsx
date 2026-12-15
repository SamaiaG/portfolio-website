/* Lightbox: one shared "click to enlarge" viewer for the case studies.

   Wrap a page (or part of it) in <LightboxProvider>; anything inside can
   call useLightbox().open (lightboxContext.js)(items, index, triggerElement), where items is the
   block's images: [{ src, alt }]. The viewer shows one image at a time,
   centred at its natural width (up to min(1200px, 92vw)); long screenshots
   scroll inside it, starting at the top. ← → (buttons and keys) move through
   the block, "1 / 3" and the alt text sit under the image. Close: the ✕,
   Escape or a click on the backdrop; focus then returns to the tile that
   opened it. Fades in and out (off under prefers-reduced-motion).
   Styles: lightbox.css. */
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { trapFocus } from './trapFocus'
import { useT } from '../i18n'
import { LightboxContext } from './lightboxContext'
import { srcSetOf } from './images'
import './lightbox.css'

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function LightboxProvider({ children }) {
  // { items, index, closing }
  const [state, setState] = useState(null)
  const triggerRef = useRef(null)

  const open = useCallback((items, index, trigger) => {
    if (!items?.length) return
    triggerRef.current = trigger
    setState({ items, index, closing: false })
  }, [])

  const finish = useCallback(() => {
    setState(null)
    // focus goes back to the tile that opened the viewer
    triggerRef.current?.focus({ preventScroll: true })
  }, [])

  const close = useCallback(() => {
    if (reducedMotion()) finish()
    else setState(s => (s ? { ...s, closing: true } : s))
  }, [finish])

  const step = useCallback(delta => {
    setState(s => (s ? { ...s, index: (s.index + delta + s.items.length) % s.items.length } : s))
  }, [])

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {state && createPortal(
        <Viewer state={state} onClose={close} onClosed={finish} onStep={step} />,
        document.body,
      )}
    </LightboxContext.Provider>
  )
}

function Viewer({ state, onClose, onClosed, onStep }) {
  const { items, index, closing } = state
  const item = items[index]
  const many = items.length > 1
  const t = useT()
  const dialogRef = useRef(null)
  const scrollRef = useRef(null)
  const closeRef = useRef(null)

  // focus the close button on open; lock the page's scroll while open
  useEffect(() => {
    closeRef.current?.focus()
    const html = document.documentElement
    const before = html.style.overflow
    html.style.overflow = 'hidden'
    return () => { html.style.overflow = before }
  }, [])

  // each image starts at its top (and its left edge)
  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0)
  }, [index])

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      else if (many && e.key === 'ArrowRight') { e.preventDefault(); onStep(1) }
      else if (many && e.key === 'ArrowLeft') { e.preventDefault(); onStep(-1) }
      else trapFocus(e, dialogRef.current)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [many, onClose, onStep])

  // a click on the backdrop (not on the image or a button) closes
  const onBackdrop = e => {
    if (e.target === e.currentTarget || e.target.classList.contains('lb__stage')) onClose()
  }

  return (
    <div
      ref={dialogRef}
      className={`lb${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lb-caption"
      onAnimationEnd={e => { if (closing && e.target === e.currentTarget) onClosed() }}
    >
      <div ref={scrollRef} className="lb__scroll" onClick={onBackdrop}>
        <div className="lb__stage">
          <figure className={`lb__figure${item.wide ? ' lb__figure--wide' : ''}`}>
            {/* described by the caption below */}
            <img className="lb__img" srcSet={srcSetOf(item.src)} sizes="100vw" src={item.src} alt="" />
            <figcaption id="lb-caption" className="lb__caption">
              {many && <span className="lb__count">{index + 1} / {items.length}</span>}
              <span>{item.alt}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <button ref={closeRef} type="button" className="lb__btn lb__close" aria-label={t('lightbox.close')} onClick={onClose}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      {many && (
        <>
          <button type="button" className="lb__btn lb__prev" aria-label={t('lightbox.previous')} onClick={() => onStep(-1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="lb__btn lb__next" aria-label={t('lightbox.next')} onClick={() => onStep(1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </div>
  )
}
