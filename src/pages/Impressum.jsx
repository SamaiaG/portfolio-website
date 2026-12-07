import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BackButton from '../components/BackButton'
import LegalText from '../components/LegalText'
import text from '../content/impressum.md?raw'
import './legal.css'

/* /impressum: the text lives in src/content/impressum.md (German, so the
   content is marked lang="de"; Back stays English like on every page).
   Title and noindex: src/seo/pages.js. */
export default function Impressum() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />
      <main id="main" tabIndex={-1} lang="de" className="container legal-page">
        <div lang="en"><BackButton className="legal-back" /></div>
        <LegalText source={text} />
      </main>
      <Footer />
    </div>
  )
}
