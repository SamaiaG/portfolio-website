import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HomeIntro from '../components/HomeIntro'
import SelectedWork from '../components/SelectedWork'
import MobileTiles from '../components/MobileTiles'
import Footer from '../components/Footer'
import FadeIn from '../components/FadeIn'
import './home.css'

// Home: the room (hero), then intro, selected work, footer.
// Phones: selected work becomes a swipe carousel, 2×2 tiles follow it,
// and the site-wide sticky "Say hello" button appears after the room.
export default function Home() {
  return (
    <div className="home-page" style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <FadeIn><HomeIntro /></FadeIn>
        <FadeIn delay={0.05}><SelectedWork /></FadeIn>
        <MobileTiles />
      </main>
      <FadeIn><Footer /></FadeIn>
    </div>
  )
}
