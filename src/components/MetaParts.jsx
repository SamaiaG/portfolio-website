// A short label row, e.g. "Volunteer client | Website redesign | Live".
// The parent element gets the class "meta-row" (src/index.css): the parts
// sit in a wrapping flex row, and the thin line before each part (except
// the first) is drawn in the gap. A part that wraps to a new line starts
// at the row's left edge, so its line falls outside the row and is
// clipped: no line ever starts or ends a line. Screen readers hear a
// comma instead of the line.
export default function MetaParts({ parts }) {
  return parts.map((part, i) => (
    <span key={part} className="meta-part">
      {i > 0 && <span className="sr-only">, </span>}
      {part}
    </span>
  ))
}
