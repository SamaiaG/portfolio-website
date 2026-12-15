import Navbar from '../components/Navbar'
import CompactFooter from '../components/CompactFooter'
import BackButton from '../components/BackButton'
import LegalText from '../components/LegalText'
import textEn from '../content/impressum.en.md?raw'
import textDe from '../content/impressum.md?raw'
import { useLang } from '../i18n'
import './legal.css'

/* The legal notice: /legal-notice (English, src/content/impressum.en.md) and
   /de/impressum (German, src/content/impressum.md, the binding version).
   Title, description and noindex: seo.legalNotice in src/i18n/<lang>.json. */
const TEXT = { en: textEn, de: textDe }

export default function Impressum() {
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
