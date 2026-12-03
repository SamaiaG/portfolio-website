/* "↗" for links that open in a new tab, drawn as an SVG.
   The ↗ character can't be used: it is an emoji character, and the site's
   fonts don't have it, so phones (Chrome on Android) show the colour emoji.
   Sized in em and drawn in currentColor, so it follows the text around it. */
export default function ExternalArrow({ className }) {
  return (
    <svg
      className={className}
      width="0.8em"
      height="0.8em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'inline-block', verticalAlign: '-0.05em', flexShrink: 0 }}
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  )
}
