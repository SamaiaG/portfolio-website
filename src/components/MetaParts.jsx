// A short label row, e.g. "Volunteer client | Website redesign | Live":
// each part is its own span, with a thin decorative line between them
// (.meta-divider in src/index.css, hidden from screen readers, who hear
// a comma instead).
import { Fragment } from 'react'

export default function MetaParts({ parts }) {
  return parts.map((part, i) => (
    <Fragment key={part}>
      {i > 0 && <><span className="meta-divider" aria-hidden="true" /><span className="sr-only">, </span></>}
      <span>{part}</span>
    </Fragment>
  ))
}
