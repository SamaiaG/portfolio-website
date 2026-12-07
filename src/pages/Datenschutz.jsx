import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BackButton from '../components/BackButton'
import LegalText from '../components/LegalText'
import text from '../content/datenschutz.md?raw'
import './legal.css'

/* /datenschutz: the text lives in src/content/datenschutz.md (German, so the
   content is marked lang="de"; Back stays English like on every page).
   Title and noindex: src/seo/pages.js. */
export default function Datenschutz() {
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
