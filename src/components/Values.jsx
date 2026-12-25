import { TESTIMONIALS } from '../business.config'

const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

// Line icons for the values grid.
const ValueIcons = [
  (props) => (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.8-3.6 3.6-6 7-6s6.2 2.4 7 6" />
    </svg>
  ),
  (props) => (
    <svg {...base} {...props}>
      <path d="M4 20c9 0 16-5 16-16C9 4 4 11 4 20Z" />
      <path d="M4 20 14 10" />
    </svg>
  ),
  (props) => (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" />
      <path d="M3.5 12h17M12 3.5v17" />
    </svg>
  ),
  (props) => (
    <svg {...base} {...props}>
      <path d="M4 5h16v11H9l-5 4Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </svg>
  ),
  (props) => (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4M11 8v6M8 11h6" />
    </svg>
  ),
  (props) => (
    <svg {...base} {...props}>
      <path d="M3 12h4l3-7 4 14 3-7h4" />
    </svg>
  ),
]


const VALUES = [
  ['Designed around you', 'Your routines, taste and budget shape every decision, not a catalogue.'],
  ['Honest materials', 'Carefully selected woods, fabrics, stone and hardware chosen to last.'],
  ['Beautiful & practical', 'Spaces that photograph well and work even better on a busy Monday.'],
  ['Clear communication', 'One point of contact, transparent quotes and regular progress updates.'],
  ['Attention to detail', 'Clean joins, aligned lines and finishes checked before anything leaves the workshop.'],
  ['End-to-end support', 'Design, production, delivery and installation handled by one team.'],
]

export function Values() {
  return (
    <section className="section values">
      <div className="section-head centered">
        <p className="kicker reveal">Why clients choose us</p>
        <h2 className="display reveal">
          Premium decisions, <em>grounded in real life.</em>
        </h2>
      </div>
      <div className="values-grid">
        {VALUES.map(([title, text], index) => {
          const Icon = ValueIcons[index % ValueIcons.length]
          return (
            <article className="value reveal" key={title} style={{ '--d': `${(index % 3) * 90}ms` }}>
              <Icon width={30} height={30} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function Testimonials() {
  if (!TESTIMONIALS.length) return null
  return (
    <section className="section testimonials">
      <div className="section-head centered">
        <p className="kicker reveal">Client words</p>
        <h2 className="display reveal">
          Spaces our clients <em>love coming home to.</em>
        </h2>
      </div>
      <div className="testimonial-grid">
        {TESTIMONIALS.map((item) => (
          <figure className="testimonial reveal" key={item.name}>
            <blockquote>“{item.quote}”</blockquote>
            <figcaption>
              <strong>{item.name}</strong>
              {item.detail && <span>{item.detail}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
