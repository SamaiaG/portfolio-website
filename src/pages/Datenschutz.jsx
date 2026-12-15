import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import BackButton from '../components/BackButton'
import LegalText from '../components/LegalText'
import textEn from '../content/privacy.en.md?raw'
import textDe from '../content/datenschutz.md?raw'
import { useLang } from '../i18n'
import './legal.css'

/* The privacy policy: /privacy (English, src/content/privacy.en.md) and
   /de/datenschutz (German, src/content/datenschutz.md, the binding version).
   Title, description and noindex: seo.privacy in src/i18n/<lang>.json. */
const TEXT = { en: textEn, de: textDe }

export default function Datenschutz() {
  const lang = useLang()
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <Navbar />
      <main id="main" tabIndex={-1} className="container legal-page">
        <BackButton className="legal-back" />
        <LegalText source={TEXT[lang]} />
      </main>
      <CompactFooter />
    </div>
  )
}
