import { Link } from 'react-router-dom'
import { SITE_URL } from '../seo/pages'
import { useT } from '../i18n'
import './legal-text.css'

/* Renders the legal texts in src/content/*.md (privacy policy and legal
   notice, English and German).
   A small subset of Markdown, so the texts can be edited without touching
   layout code:
     # / ## / ### headings (## gets an id for the table of contents)
     "- " list items, blank line = new paragraph, line break inside a paragraph = <br>
     **bold**, [text](url), bare https:// URLs and e-mail addresses become links
   External links open in a new tab; links to this site stay in the app. */

// "Webanalyse mit GoatCounter" -> "webanalyse-mit-goatcounter"
const slugify = text => text.toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function TextLink({ href, children }) {
  const t = useT()
  if (href.startsWith('#') || href.startsWith('mailto:')) return <a href={href}>{children}</a>
  const internal = href.startsWith('/') ? href : href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) || '/' : null
  if (internal) return <Link to={internal}>{children}</Link>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}<span className="sr-only">{t('common.newTab')}</span>
    </a>
  )
}

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s]+)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g

function inline(text, keyPrefix = '') {
  const out = []
  let last = 0, i = 0
  for (const m of text.matchAll(INLINE)) {
    let end = m.index + m[0].length
    let node
    const key = `${keyPrefix}${i++}`
    if (m[1] !== undefined) node = <strong key={key}>{inline(m[1], key + '.')}</strong>
    else if (m[2] !== undefined) node = <TextLink key={key} href={m[3]}>{m[2]}</TextLink>
    else if (m[4] !== undefined) {
      // a URL at the end of a sentence: the final . , ; : ) is text, not part of the link
      const url = m[4].replace(/[.,;:)]+$/, '')
      end = m.index + url.length
      node = <TextLink key={key} href={url}>{url}</TextLink>
    } else node = <TextLink key={key} href={`mailto:${m[5]}`}>{m[5]}</TextLink>
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(node)
    last = end
  }
  // a URL's trailing punctuation was skipped above: everything after `last` is plain text
  if (last < text.length) out.push(text.slice(last))
  return out
}

export default function LegalText({ source }) {
  const blocks = source
    .replace(/<!--[\s\S]*?-->/g, '')
    .split(/\n\s*\n/)
    .map(b => b.split('\n').map(l => l.trimEnd()).filter(Boolean))
    .filter(b => b.length)

  return (
    <div className="legal-text">
      {blocks.map((lines, i) => {
        const first = lines[0]
        const heading = first.match(/^(#{1,3}) (.*)$/)
        if (heading && lines.length === 1) {
          const [, hashes, text] = heading
          const Tag = `h${hashes.length}`
          return <Tag key={i} id={hashes.length === 2 ? slugify(text) : undefined}>{inline(text)}</Tag>
        }
        if (lines.every(l => l.startsWith('- '))) {
          return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>
        }
        return (
          <p key={i}>
            {lines.map((l, j) => <span key={j}>{j > 0 && <br />}{inline(l)}</span>)}
          </p>
        )
      })}
    </div>
  )
}
