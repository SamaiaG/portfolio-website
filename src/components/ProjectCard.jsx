import { Link } from 'react-router-dom'
import imageSizes from '../data/image-sizes.json'
import './project-card.css'

/**
 * variant="full"    — Work page card: framed image + tag + title + full description
 * variant="compact" — Home page card: framed image + tag + title + short (2-line) description
 *
 * status="upcoming" — not clickable yet: the image is blurred and a
 * "Coming soon" tag sits on top of it.
 */
export default function ProjectCard({
  title,
  type,
  cardImage,
  shortDescription,
  slug,
  status,
  variant = 'full',
  style,
}) {
  const upcoming = status === 'upcoming'
  const [w, h] = imageSizes[cardImage] ?? []

  const content = (
    <>
      <div className="pcard__thumb">
        <div className="pcard__frame">
          {cardImage && <img src={cardImage} alt="" width={w} height={h} loading="lazy" />}
          {upcoming && <span className="pcard__soon">Coming soon</span>}
        </div>
      </div>

      <div className="pcard__body">
        {type && <span className="pcard__tag">{type}</span>}
        <h3 className="pcard__title">{title}</h3>
        {shortDescription && <p className="pcard__text">{shortDescription}</p>}
      </div>
    </>
  )

  if (upcoming || !slug) {
    return (
      <article className={`pcard pcard--${variant} pcard--upcoming`} style={style}>
        {content}
      </article>
    )
  }

  return (
    <Link to={slug} className={`pcard pcard--${variant}`} style={style}>
      {content}
    </Link>
  )
}
