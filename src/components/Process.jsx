import { useEffect, useRef } from 'react'
import { CONSULTATION_URL, pad } from '../lib/site'
import { ArrowRight } from './Icons'

const PROCESS_STEPS = [
  {
    title: 'Consultation',
    text: 'We meet on site or by phone to understand your space, routines, budget range and the feeling you want to create.',
    deliverables: ['Site visit', 'Measurements', 'Budget range'],
  },
  {
    title: 'Design',
    text: 'Layouts, materials, finishes and furniture details are developed into one clear direction for you to review and approve.',
    deliverables: ['Layout plan', 'Material palette', 'Detailed quote'],
  },
  {
    title: 'Production',
    text: 'Approved furniture and cabinetry are made to measure, with progress updates as each piece takes shape.',
    deliverables: ['Made to measure', 'Quality checks', 'Progress updates'],
  },
  {
    title: 'Delivery & installation',
    text: 'Everything is delivered, fitted and finished on site, then reviewed together with you before handover.',
    deliverables: ['Delivery', 'Fitting & finishing', 'Final walkthrough'],
  },
]

export function Process() {
  const listRef = useRef(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return undefined
    let frame = 0
    const update = () => {
      const rect = list.getBoundingClientRect()
      const anchor = window.innerHeight * 0.6
      const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height))
      list.style.setProperty('--progress', progress.toFixed(3))
      list.querySelectorAll('.step').forEach((step) => {
        step.classList.toggle('is-active', step.getBoundingClientRect().top < anchor)
      })
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="process" className="section process">
      <div className="process-intro">
        <p className="kicker reveal">How we work</p>
        <h2 className="display reveal">
          A calm, clear path <em>from idea to installed space.</em>
        </h2>
        <p className="lead reveal">
          Four stages, one point of contact, and no surprises. You always know what happens next
          and what you will receive at each step.
        </p>
        <a className="button button-brass reveal" href={CONSULTATION_URL} target="_blank" rel="noreferrer">
          Start with a free consultation <ArrowRight />
        </a>
      </div>

      <ol className="steps" ref={listRef}>
        {PROCESS_STEPS.map((step, index) => (
          <li className="step" key={step.title}>
            <span className="step-num">{pad(index + 1)}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul>
                {step.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
