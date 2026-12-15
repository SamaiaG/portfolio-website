// Structured content for the decision-led case studies, by language, then by
// project id. en/ is the source; de/ has the same structure (same keys, same
// image paths), so only the text changes. `npm run i18n:check` lists the text
// in de/ that is still the same as in en/.
// Projects not listed here use the older template in ProjectPage.jsx.
import tierheimEn from './en/tierheim-helenenhof'
import pentisEn from './en/pentis'
import sideBySideEn from './en/side-by-side'
import tierheimDe from './de/tierheim-helenenhof'
import pentisDe from './de/pentis'
import sideBySideDe from './de/side-by-side'

export default {
  en: {
    'tierheim-helenenhof': tierheimEn,
    pentis: pentisEn,
    'side-by-side': sideBySideEn,
  },
  de: {
    'tierheim-helenenhof': tierheimDe,
    pentis: pentisDe,
    'side-by-side': sideBySideDe,
  },
}
