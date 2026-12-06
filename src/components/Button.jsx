import './button.css'

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 12H19M19 12L13 6M19 12L13 18" />
    </svg>
  )
}

/* Round arrow. With href / onClick it is a link / button;
   without, it is decoration (e.g. inside a card that is already a link). */
function ArrowButton({ hovered = false, onClick, href, target, rel, label }) {
  const className = `sg-arrow${hovered ? ' is-active' : ''}`

  if (href) {
    return <a href={href} target={target} rel={rel} className={className} aria-label={label}><ArrowIcon /></a>
  }
  if (onClick) {
    return <button type="button" onClick={onClick} className={className} aria-label={label}><ArrowIcon /></button>
  }
  return <span className={className} aria-hidden="true"><ArrowIcon /></span>
}

/* track: GoatCounter click event name (data-goatcounter-click), e.g. "cv-home" */
export default function Button({ variant = 'primary', href, target, rel, children, onClick, hovered, type, disabled, arrow, label, style, track }) {
  if (variant === 'arrow') {
    return <ArrowButton hovered={hovered} onClick={onClick} href={href} target={target} rel={rel} label={label} />
  }

  const className = `sg-btn sg-btn--${variant}`
  const content = (
    <>
      {children}
      {arrow && <ArrowIcon />}
    </>
  )

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={className} style={style} data-goatcounter-click={track}>
        {content}
      </a>
    )
  }

  return (
    <button type={type ?? 'button'} disabled={disabled} onClick={onClick} className={className} style={style} data-goatcounter-click={track}>
      {content}
    </button>
  )
}
