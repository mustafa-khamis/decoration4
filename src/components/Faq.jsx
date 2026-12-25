import { useState } from 'react'
import { BUSINESS } from '../business.config'
import { CONSULTATION_URL } from '../lib/site'
import { ArrowRight, Plus } from './Icons'

const FAQS = [
  [
    'How does a project start?',
    'With a free consultation. We discuss your space, how you use it, your timeline and your budget range, then take measurements so the design starts from accurate information.',
  ],
  [
    'Do you work on homes and commercial spaces?',
    `Yes. We design and build for houses, apartments, offices, shops and hospitality spaces across ${BUSINESS.location.split(',')[0]}.`,
  ],
  [
    'Can you work within my budget?',
    'Yes. Share your range early and we will recommend layouts, materials and finishes that give you the best result for it, with a clear, itemised quote before production.',
  ],
  [
    'How long does a custom piece or kitchen take?',
    'It depends on the size of the project and the materials chosen. You receive a realistic schedule once the design is approved, and updates throughout production.',
  ],
  [
    'Do you handle delivery and installation?',
    'Always. Our own team delivers, fits and finishes everything on site, then walks through the result with you before handover.',
  ],
]

export function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section faq">
      <div className="faq-intro">
        <p className="kicker reveal">Questions</p>
        <h2 className="display reveal">
          Good to know <em>before we begin.</em>
        </h2>
        <p className="lead reveal">Can’t find what you are looking for? Ask us directly. We are happy to help.</p>
        <a className="text-link reveal" href={CONSULTATION_URL} target="_blank" rel="noreferrer">
          Ask on WhatsApp <ArrowRight width={18} height={18} />
        </a>
      </div>

      <div className="faq-list">
        {FAQS.map(([question, answer], index) => {
          const isOpen = open === index
          return (
            <div className={`faq-item reveal ${isOpen ? 'is-open' : ''}`} key={question}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${index}`}
                  id={`faq-q-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  {question}
                  <Plus width={22} height={22} />
                </button>
              </h3>
              <div className="faq-answer" id={`faq-${index}`} role="region" aria-labelledby={`faq-q-${index}`}>
                <div>
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
