// The character illustration: the girl at her laptop. A standalone page
// (public/assets/hero-girl/, transparent background, its own cursor and
// motion logic), embedded as decoration: hidden from screen readers and out
// of the tab order. It draws the girl centred and standing on the bottom edge
// of whatever box it gets; the page around it only sizes that box
// (shape 49 : 68.5, see public/assets/hero-girl/css/hero.css).
export default function CharacterIllustration({ className = '' }) {
  return (
    <iframe
      className={`character-illustration ${className}`.trim()}
      src="/assets/hero-girl/index.html"
      title="Illustration: Samaia at her laptop"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
