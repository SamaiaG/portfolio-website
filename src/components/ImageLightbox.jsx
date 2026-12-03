import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { trapFocus } from './trapFocus'

/* Magnifier for the enlarged image: a round lens that follows the
   pointer (mouse, pen or finger) and shows that spot ZOOM× larger */
const ZOOM = 3
const LENS = 200

function MagnifierIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4M11 8v6M8 11h6" />
    </svg>
  )
}

// a <button> that looks like the block it wraps
const buttonReset = {
  display: 'block',
  width: '100%',
  padding: 0,
  margin: 0,
  border: 0,
  background: 'none',
  font: 'inherit',
  color: 'inherit',
  textAlign: 'inherit',
}

export default function ImageLightbox({ src, alt = '', radius = '20px', style, triggerStyle, imageStyle, children }) {
  const [open, setOpen] = useState(false)
  const [closeHovered, setCloseHovered] = useState(false)
  const [hovered, setHovered] = useState(false)
  // very tall images (whole web pages) would be unreadable at screen height,
  // so they keep full width and scroll instead
  const [veryTall, setVeryTall] = useState(false)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const [magnify, setMagnify] = useState(false)
  const [lens, setLens] = useState(null) // { x, y, bgX, bgY, bgW, bgH } in screen pixels
  const [magHovered, setMagHovered] = useState(false)

  // every time the lightbox opens, the magnifier starts off
  const openBox = () => { setMagnify(false); setLens(null); setOpen(true) }

  const moveLens = e => {
    if (!magnify) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - r.left
    const py = e.clientY - r.top
    if (px < 0 || py < 0 || px > r.width || py > r.height) return setLens(null)
    setLens({
      x: e.clientX,
      y: e.clientY,
      bgW: r.width * ZOOM,
      bgH: r.height * ZOOM,
      bgX: LENS / 2 - px * ZOOM,
      bgY: LENS / 2 - py * ZOOM,
    })
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    if (!open) return
    const trigger = triggerRef.current
    closeRef.current?.focus()
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false)
      else trapFocus(e, dialogRef.current)  // Tab stays inside the dialog
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      trigger?.focus()   // back to the image that opened it
    }
  }, [open])

  return (
    <>
      {/* the trigger is a native button (Enter / Space for free); its
          content is spans only, which is valid inside a button */}
      {children
        ? <button
            type="button"
            ref={triggerRef}
            aria-label={alt ? `Open larger image: ${alt}` : 'Open larger image'}
            onClick={openBox}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              ...buttonReset,
              cursor: 'zoom-in',
              height: '100%',
              transition: 'transform 0.2s ease',
              transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
              borderRadius: '16px',
              ...triggerStyle,
            }}
          >{children}</button>
        : (
          <button
            type="button"
            ref={triggerRef}
            aria-label={alt ? `Open larger image: ${alt}` : 'Open larger image'}
            onClick={openBox}
            style={{
              ...buttonReset,
              borderRadius: radius,
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-surface)',
              padding: '30px',
              cursor: 'zoom-in',
              ...style,
            }}
          >
            <img src={src} alt={alt} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </button>
        )
      }

      {open && createPortal(
        <div
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--color-scrim)',
            backdropFilter: 'blur(6px)',
            padding: '24px',
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={alt || 'Enlarged image'}
            onClick={e => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--color-surface)',
              borderRadius: '28px',
              padding: '48px',
              position: 'relative',
              boxShadow: '0 32px 80px var(--color-shadow)',
              // fit the image to the screen height; the box is only as wide as the image
              width: veryTall ? '90vw' : 'auto',
              maxWidth: veryTall ? '1200px' : '100%',
              maxHeight: '90vh',
              boxSizing: 'border-box',
              overflow: 'auto',
            }}
          >
            <button
              type="button"
              onClick={() => { setMagnify(m => !m); setLens(null) }}
              aria-pressed={magnify}
              aria-label="Magnifier"
              title={magnify ? 'Magnifier on: move over the image' : 'Magnifier'}
              onMouseEnter={() => setMagHovered(true)}
              onMouseLeave={() => setMagHovered(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '64px',
                width: '36px',
                height: '36px',
                borderRadius: '100px',
                border: `1px solid ${magnify || magHovered ? 'var(--color-text)' : 'var(--color-border-strong)'}`,
                backgroundColor: magnify ? 'var(--color-text)' : magHovered ? 'var(--color-hover)' : 'transparent',
                color: magnify ? 'var(--color-bg)' : 'var(--color-text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'background-color 0.22s ease, color 0.22s ease, border-color 0.22s ease',
              }}
            >
              <MagnifierIcon />
            </button>

            <button
              ref={closeRef}
              onClick={() => setOpen(false)}
              aria-label="Close"
              onMouseEnter={() => setCloseHovered(true)}
              onMouseLeave={() => setCloseHovered(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '36px',
                height: '36px',
                borderRadius: '100px',
                border: `1px solid ${closeHovered ? 'var(--color-text)' : 'var(--color-border-strong)'}`,
                backgroundColor: closeHovered ? 'var(--color-text)' : 'transparent',
                color: closeHovered ? 'var(--color-bg)' : 'var(--color-text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '16px',
                lineHeight: 1,
                flexShrink: 0,
                transition: 'background-color 0.22s ease, color 0.22s ease, border-color 0.22s ease',
              }}
            >
              ✕
            </button>

            <img
              src={src}
              alt={alt}
              draggable={false}
              onPointerDown={moveLens}
              onPointerMove={moveLens}
              onPointerLeave={() => setLens(null)}
              onPointerUp={e => { if (e.pointerType !== 'mouse') setLens(null) }}
              onLoad={e => setVeryTall(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth * 3)}
              style={veryTall ? {
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: '12px',
                cursor: magnify ? 'none' : undefined,
                touchAction: magnify ? 'none' : undefined,
                ...imageStyle,
              } : {
                // full screen height (minus the box padding), width follows
                display: 'block',
                width: 'auto',
                height: 'auto',
                maxWidth: '100%',
                maxHeight: 'calc(90vh - 96px)',
                margin: '0 auto',
                borderRadius: '12px',
                cursor: magnify ? 'none' : undefined,
                touchAction: magnify ? 'none' : undefined,
                ...imageStyle,
              }}
            />
            {magnify && lens && (
              <div
                aria-hidden="true"
                style={{
                  position: 'fixed',
                  left: lens.x - LENS / 2,
                  top: lens.y - LENS / 2,
                  width: LENS,
                  height: LENS,
                  borderRadius: '50%',
                  border: '3px solid var(--color-surface)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3), 0 0 0 1px var(--color-border-strong)',
                  backgroundImage: `url("${src}")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundColor: 'var(--color-surface)',
                  backgroundSize: `${lens.bgW}px ${lens.bgH}px`,
                  backgroundPosition: `${lens.bgX}px ${lens.bgY}px`,
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              />
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
