import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import BackButton from '../components/BackButton'
import LegalText from '../components/LegalText'
import text from '../content/impressum.md?raw'
import { useLang } from '../i18n'
import './legal.css'

/* /impressum: the text lives in src/content/impressum.md (German, so the
   content is marked lang="de"; Back and the navbar and footer are in the
   language the visitor came from, English when opened directly).
   One address for both languages: /impressum, never /de/impressum.
   Title and noindex: src/seo/pages.js. */
export default function Impressum() {
  const lang = useLang()
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />
      <main id="main" tabIndex={-1} lang="de" className="container legal-page">
        <div lang={lang}><BackButton className="legal-back" /></div>
        <LegalText source={text} />
      </main>
      <CompactFooter />
    </div>
  )
}
