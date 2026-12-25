import { useEffect, useRef } from 'react'
import { BUSINESS, STOCK } from '../business.config'
import { SmartImage } from './SmartImage'

export function Band() {
  const ref = useRef(null)

  useEffect(() => {
    const section = ref.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let frame = 0
    const update = () => {
      const rect = section.getBoundingClientRect()
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.12
      section.style.setProperty('--shift', `${offset.toFixed(1)}px`)
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="band" ref={ref} aria-label="Our approach">
      <SmartImage src={STOCK.band} fallback={STOCK.fallback} alt="" />
      <div className="band-copy">
        <p className="kicker">The {BUSINESS.shortName} approach</p>
        <blockquote className="reveal">
          “Every piece is drawn for one room, one family and <em>one way of living.</em>”
        </blockquote>
      </div>
    </section>
  )
}
