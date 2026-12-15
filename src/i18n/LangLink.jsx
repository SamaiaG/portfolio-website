/* A react-router <Link> that stays in the current language:
   <LangLink to="/work"> goes to /work in English and /de/work in German,
   <LangLink to="/privacy"> to /privacy or /de/datenschutz. */
import { Link } from 'react-router-dom'
import { useLang } from '.'
import { localePath } from './languages'

export default function LangLink({ to, ...rest }) {
  const lang = useLang()
  return <Link to={localePath(to, lang)} {...rest} />
}
