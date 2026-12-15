// /explorations/room: the room on its own page, full screen and interactive,
// as it was on the old home page (RoomHero, unchanged), with a way back to
// Explorations. Styles: src/pages/room.css.
import { useT } from '../i18n'
import LangLink from '../i18n/LangLink'
import RoomHero from '../components/RoomHero'
import './room.css'

export default function Room() {
  const t = useT()
  return (
    <main id="main" tabIndex={-1} className="room-page">
      <h1 className="sr-only">{t('room.title')}</h1>
      <RoomHero />
      {/* after the room in the reading order (RoomHero's "Skip the room"
          link lands here), shown top left */}
      <LangLink id="home-intro-title" className="room-page__back" to="/explorations">
        <span aria-hidden="true">←</span> {t('room.back')}
      </LangLink>
    </main>
  )
}
