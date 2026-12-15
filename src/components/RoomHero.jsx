// Room illustration – kept for the Explorations page. Not used on Home.
//
// Hero: the interactive room.
// The room lives as a standalone page in public/assets/girl_current/ and is
// embedded here. Links inside it open in the full window (<base target="_top">).
// Full screen height (./room-hero.css): the room scales to fill it without
// adding floor (girl_current/css/scene.css). On phones the greeting sits at the
// bottom of the first screen and the hero is a little taller, so the buttons
// come just below it (girl_current/css/mobile.css).
import SkipLink from './SkipLink'
import { useT } from '../i18n'
import './room-hero.css'

export default function RoomHero() {
  const t = useT()
  return (
    <section
      className="room-hero"
      style={{ position: 'relative', width: '100%', overflow: 'hidden' }}
    >
      {/* keyboard: past the room's objects to the greeting (HomeIntro, id home-intro-title) */}
      <SkipLink to="home-intro-title">{t('room.skip')}</SkipLink>
      <iframe
        src="/assets/girl_current/index.html"
        title={t('room.iframeTitle')}
        style={{ display: 'block', width: '100%', height: '100%', border: 'none' }}
      />
    </section>
  )
}
