import { useState } from 'react'
import { Arrow, ArrowLeft, Star } from './Icons'
import Reveal from './Reveal'
import { testimonials } from '../data/products'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const total = testimonials.length
  const current = testimonials[index]

  const next = () => setIndex((index + 1) % total)
  const prev = () => setIndex((index - 1 + total) % total)

  return (
    <section className="section container">
      <Reveal as="h2" type="up" className="center-title">What Our Players Are Saying</Reveal>
      <Reveal as="p" type="up" delay={0.1} className="center-sub">
        Explore real experiences from customers who found the right gear for their sport and
        active lifestyle.
      </Reveal>

      <div className="testi">
        <div className="testi-thumbs">
          {testimonials.map((t, i) => (
            <Reveal type="right" delay={0.15 + i * 0.08} key={t.name}>
              <button
                className={`testi-thumb ${i === index ? 'active' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={t.name}
              >
                <img src={t.image} alt={t.name} loading="lazy" />
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal type="up" delay={0.2} className="testi-body">
          {/* key = index, so the photo and text fade in again on every change */}
          <img key={`img-${index}`} src={current.image} alt={current.name} className="testi-main swap-in" />
          <div className="testi-text">
            <div key={`txt-${index}`} className="swap-in">
              <p className="quote">"{current.text}"</p>
              <div className="testi-person">
                <img src={current.image} alt="" />
                <div>
                  <strong>{current.name}</strong>
                  <span>{current.role}</span>
                  <div><Star /><Star /><Star /><Star /><Star /></div>
                </div>
              </div>
            </div>
            <div className="testi-nav">
              <div>
                <button onClick={prev} aria-label="Previous"><ArrowLeft width={16} height={16} /></button>
                <button onClick={next} className="orange" aria-label="Next"><Arrow width={16} height={16} /></button>
              </div>
              <span className="counter">
                <strong>{String(index + 1).padStart(2, '0')}</strong>/{String(total).padStart(2, '0')}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
