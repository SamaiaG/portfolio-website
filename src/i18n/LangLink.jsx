/* A react-router <Link> that stays in the current language:
   <LangLink to="/work"> goes to /work in English and /de/work in German.
   Links to the shared pages (Impressum, Datenschutz) keep their one address
   and carry the language along, so the navbar and footer there stay in the
   language the visitor came from. */
import { Link } from 'react-router-dom'
import { useLang } from '.'
import { localePath, isSharedPath } from './languages'

export default function LangLink({ to, ...rest }) {
  const lang = useLang()
  return (
    <Link
      to={localePath(to, lang)}
      state={isSharedPath(to) ? { lang } : undefined}
      {...rest}
    />
  )
}
