// Hero: the interactive room.
// The room lives as a standalone page in public/assets/girl_current/ and is
// embedded here. Links inside it open in the full window (<base target="_top">).
// Full screen height (src/pages/home.css): the room scales to fill it without
// adding floor (girl_current/css/scene.css). On phones the greeting sits at the
// bottom of the first screen and the hero is a little taller, so the buttons
// come just below it (girl_current/css/mobile.css).
import SkipLink from './SkipLink'

export default function Hero() {
  return (
    <section
      className="hero-section"
      style={{ position: 'relative', width: '100%', overflow: 'hidden' }}
    >
      {/* keyboard: past the room's objects to the greeting (HomeIntro) */}
      <SkipLink to="home-intro-title">Skip the room</SkipLink>
      <iframe
        src="/assets/girl_current/index.html"
        title="My room — each object opens part of the portfolio"
        style={{ display: 'block', width: '100%', height: '100%', border: 'none' }}
      />
    </section>
  )
}
