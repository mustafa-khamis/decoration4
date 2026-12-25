import { useEffect, useRef } from 'react'
import { STOCK } from '../business.config'
import { pad } from '../lib/site'
import { SmartImage } from './SmartImage'
import { ArrowUpRight, ChevronLeft, ChevronRight, Close } from './Icons'

export function Portfolio({ images, onOpen }) {
  return (
    <section id="work" className="section work">
      <div className="section-head split">
        <div>
          <p className="kicker reveal">Selected work</p>
          <h2 className="display reveal">
            Crafted for real homes, <em>finished with care.</em>
          </h2>
        </div>
        <p className="lead reveal">
          Living rooms, kitchens, statement furniture and feature walls, each made to measure and
          installed by our own team.
          <span className="work-count">{pad(images.length)} projects shown</span>
        </p>
      </div>

      <div className="work-grid">
        {images.map((image, index) => (
          <button
            type="button"
            className="work-item reveal"
            key={`${image.src}-${index}`}
            onClick={() => onOpen(index)}
            aria-label={`View ${image.title || 'project'} larger`}
          >
            <SmartImage src={image.src} fallback={STOCK.fallback} alt={image.alt} />
            <span className="work-caption">
              <span className="work-num">{pad(index + 1)}</span>
              <span>
                <strong>{image.title}</strong>
                <small>{image.category}</small>
              </span>
              <ArrowUpRight width={20} height={20} />
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function Lightbox({ images, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const image = images[index]
  const total = images.length

  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    document.body.classList.add('menu-open')
    return () => {
      document.body.classList.remove('menu-open')
      previous?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onChange((index + 1) % total)
      if (event.key === 'ArrowLeft') onChange((index - 1 + total) % total)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, total, onChange, onClose])

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${image.title} – image ${index + 1} of ${total}`}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <button ref={closeRef} className="lightbox-close" type="button" onClick={onClose} aria-label="Close">
        <Close width={22} height={22} />
      </button>
      <button className="lightbox-nav prev" type="button" onClick={() => onChange((index - 1 + total) % total)} aria-label="Previous image">
        <ChevronLeft width={26} height={26} />
      </button>
      <figure key={image.src}>
        <SmartImage src={image.src} fallback={STOCK.fallback} alt={image.alt} loading="eager" />
        <figcaption>
          <span>
            <strong>{image.title}</strong>
            <small>{image.category}</small>
          </span>
          <span className="lightbox-count">
            {pad(index + 1)} / {pad(total)}
          </span>
        </figcaption>
      </figure>
      <button className="lightbox-nav next" type="button" onClick={() => onChange((index + 1) % total)} aria-label="Next image">
        <ChevronRight width={26} height={26} />
      </button>
    </div>
  )
}
