// One project card, shared by Home ("Selected work") and the Work page.
// Texts from src/data/projects.<lang>.json: homeTitle (or title), homeMeta,
// homeSummary, cardImage, cardImageAlt. Styles: src/components/work-card.css.
//
// The whole card is one link to the case study, but only when that page
// exists (status "live"): archived and upcoming projects show the same card
// without a link, so no card leads to "Page not found".
import LangLink from '../i18n/LangLink'
import imageSizes from '../data/image-sizes.json'
import MetaParts from './MetaParts'
import './work-card.css'

export default function WorkCard({ project, headingLevel = 3 }) {
  const { id, title, homeTitle, homeMeta, homeSummary, cardImage, cardImageAlt, status } = project
  const [w, h] = imageSizes[cardImage] ?? []
  const Heading = `h${headingLevel}`
  const live = status === 'live'
  // ["Volunteer client", "Website", "2026"] → two tags, without the year
  const tags = (homeMeta ?? []).filter(t => !/^\d{4}$/.test(t))

  const content = (
    <>
      <div className="work-card__image card-link__image">
        <img src={cardImage} alt={cardImageAlt ?? ''} width={w} height={h} loading="lazy" />
      </div>
      <div className="work-card__body">
        {tags.length > 0 && (
          <p className="work-card__tags"><MetaParts parts={tags} /></p>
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
