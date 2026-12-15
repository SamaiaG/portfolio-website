import Navbar from '../components/Navbar'
import HomeHero from '../components/HomeHero'
import SelectedWork from '../components/SelectedWork'
import HowIWork from '../components/HowIWork'
import SiteFooter from '../components/SiteFooter'
import Splash from '../components/Splash'
import HeroEntrance from '../components/HeroEntrance'
import './home.css'

// Home: four sections, each at least one screen tall: the hero (the girl at
// her laptop, text in the corners), Selected work, How I work, and the dark
// closing section with the footer.
export default function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <main id="main" tabIndex={-1}>
        <HomeHero />
        <SelectedWork />
        <HowIWork />
      </main>
      <SiteFooter />
      {/* phones, first visit of the session: the intro overlay */}
      <Splash />
      {/* 768px and up, first visit of the session: the hero's entrance */}
      <HeroEntrance />
    </div>
  )
}
