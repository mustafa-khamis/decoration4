import { useRef, useState } from 'react'
import { STOCK } from '../business.config'
import { pad } from '../lib/site'
import { SmartImage } from './SmartImage'
import { ArrowUpRight } from './Icons'

const SERVICE_DETAILS = [
  {
    title: 'Interior design',
    text: 'A complete direction for the room: layout, lighting, colour, materials and styling, resolved together so everything feels intentional.',
    tags: ['Concept', 'Materials', 'Lighting'],
    image: STOCK.interiors,
  },
  {
    title: 'Custom-made furniture',
    text: 'Sofas, chairs, tables and storage drawn and built around your exact space, so every piece fits, functions and feels personal.',
    tags: ['Seating', 'Tables', 'Storage'],
    image: '/3.webp',
  },
  {
    title: 'Fitted kitchens & cabinets',
    text: 'Cabinetry planned around how you cook and store, with durable finishes and a built-in look from the very first day.',
    tags: ['Kitchens', 'Wardrobes', 'Vanities'],
    image: '/2.webp',
  },
  {
    title: 'Space planning',
    text: 'Smart layouts that use every corner well, agreed before production begins to avoid guesswork and costly changes.',
    tags: ['Layouts', 'Flow', 'Zoning'],
    image: STOCK.planning,
  },
  {
    title: 'Execution & installation',
    text: 'Coordinated production, delivery and on-site fitting, with clear updates from the workshop to the final walkthrough.',
    tags: ['Production', 'Fitting', 'Finishing'],
    image: '/4.webp',
  },
]

export function Services() {
  const [hovered, setHovered] = useState(null)
  const previewRef = useRef(null)

  function movePreview(event) {
    if (!previewRef.current) return
    previewRef.current.style.setProperty('--x', `${event.clientX}px`)
    previewRef.current.style.setProperty('--y', `${event.clientY}px`)
  }

  return (
    <section id="services" className="section services">
      <div className="section-head split">
        <div>
          <p className="kicker reveal">Services</p>
          <h2 className="display reveal">
            From the first sketch <em>to the final fitting.</em>
          </h2>
        </div>
        <p className="lead reveal">
          One studio for design, making and installation. Choose a single service or let us carry
          the whole project from idea to handover.
        </p>
      </div>

      <ol className="service-list" onMouseMove={movePreview} onMouseLeave={() => setHovered(null)}>
        {SERVICE_DETAILS.map((service, index) => (
          <li
            key={service.title}
            className={`service-row reveal ${hovered === index ? 'is-hovered' : ''}`}
            onMouseEnter={() => setHovered(index)}
          >
            <span className="service-index">{pad(index + 1)}</span>
            <h3>{service.title}</h3>
            <div className="service-body">
              <p>{service.text}</p>
              <ul>
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
            <SmartImage className="service-thumb" src={service.image} fallback={STOCK.fallback} alt="" />
            <ArrowUpRight className="service-arrow" width={26} height={26} />
          </li>
        ))}
      </ol>

      <div className={`service-preview ${hovered !== null ? 'is-visible' : ''}`} ref={previewRef} aria-hidden="true">
        {SERVICE_DETAILS.map((service, index) => (
          <SmartImage
            key={service.title}
            src={service.image}
            fallback={STOCK.fallback}
            alt=""
            className={hovered === index ? 'is-current' : ''}
          />
        ))}
      </div>
    </section>
  )
}
