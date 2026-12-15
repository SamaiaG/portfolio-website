// One project card, shared by Home ("Selected work") and the Work page.
// Texts from src/data/projects.<lang>.json: homeTitle (or title), homeMeta,
// homeSummary, cardImage, cardImageAlt. Styles: src/components/work-card.css.
//
// The whole card is one link to the case study, but only when that page
// exists (status "live"): archived and upcoming projects show the same card
// without a link, so no card leads to "Page not found".
import LangLink from '../i18n/LangLink'
import { sizeOf, responsive } from './images'
import MetaParts from './MetaParts'
import './work-card.css'

// how wide the card image is shown (the Work grid, Home, and the wider
// "next project" card under a case study)
const CARD_SIZES = '(min-width: 1024px) 400px, (min-width: 768px) 80vw, calc(100vw - 100px)'

/* first: the first card on the Work page, on the first screen: loaded
   straight away, before other images */
export default function WorkCard({ project, headingLevel = 3, first = false }) {
  const { id, title, homeTitle, homeMeta, homeSummary, cardImage, cardImageAlt, status } = project
  const [w, h] = sizeOf(cardImage) ?? []
  const Heading = `h${headingLevel}`
  const live = status === 'live'
  // ["Volunteer client", "Website", "2026"] → two tags, without the year
  const tags = (homeMeta ?? []).filter(t => !/^\d{4}$/.test(t))

  const content = (
    <>
      <div className="work-card__image card-link__image">
        <img
          {...responsive(cardImage, CARD_SIZES, !first)}
          src={cardImage}
          alt={cardImageAlt ?? ''}
          width={w}
          height={h}
          loading={first ? 'eager' : 'lazy'}
          fetchPriority={first ? 'high' : undefined}
          decoding="async"
        />
      </div>
      <div className="work-card__body">
        {tags.length > 0 && (
          <p className="work-card__tags meta-row"><MetaParts parts={tags} /></p>
        )}
        <Heading className="work-card__title">{homeTitle ?? title}</Heading>
        <p className="work-card__text">{homeSummary}</p>
      </div>
    </>
  )

  return (
    <li className="work-grid__item">
      {live
        ? <LangLink className="work-card card-link" to={`/work/${id}`}>{content}</LangLink>
        : <div className="work-card">{content}</div>}
    </li>
  )
}
