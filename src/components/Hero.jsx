// Hero: the interactive room.
// The room lives as a standalone page in public/assets/girl_current/ and is
// embedded here. Links inside it open in the full window (<base target="_top">).
// Full screen height: the room scales to fill it without adding floor
// (girl_current/css/scene.css); on phones the greeting and buttons sit under it.
export default function Hero() {
  return (
    <section
      className="hero-section"
      style={{ position: 'relative', width: '100%', height: '100svh', overflow: 'hidden' }}
    >
      <iframe
        src="/assets/girl_current/index.html"
        title="My room — each object opens part of the portfolio"
        style={{ display: 'block', width: '100%', height: '100%', border: 'none' }}
      />
    </section>
  )
}
