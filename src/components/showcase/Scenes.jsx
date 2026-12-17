import { useEffect, useState } from 'react'
import { Logo, Arrow, Heart, Star } from '../Icons'
import { products, categories, testimonials } from '../../data/products'

/* ---------- small helpers ---------- */

// Counts from 0 up to `to` once, with an ease-out curve
function useCount(to, duration = 1400, delay = 500) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let interval
    const timer = setTimeout(() => {
      const start = Date.now()
      interval = setInterval(() => {
        const k = Math.min(1, (Date.now() - start) / duration)
        setValue(Math.round(to * (1 - Math.pow(1 - k, 3))))
        if (k === 1) clearInterval(interval)
      }, 30)
    }, delay)
    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [to, duration, delay])
  return value
}

// Moves through 0..n-1 every `every` ms (stops at the last one)
function useStep(n, every, delay = 0) {
  const [i, setI] = useState(0)
  useEffect(() => {
    let interval
    const timer = setTimeout(() => {
      interval = setInterval(() => setI((x) => (x < n - 1 ? x + 1 : x)), every)
    }, delay)
    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [n, every, delay])
  return i
}

const d = (s) => ({ animationDelay: `${s}s` })

function MiniCard({ p, delay = 0, anim = 'up' }) {
  return (
    <div className={`m-card a-${anim}`} style={d(delay)}>
      <span className="m-like"><Heart /></span>
      <div className="m-img">
        <img src={p.image} alt="" className={p.fill ? 'fill' : ''} />
      </div>
      <div className="m-meta">
        <Star /> {p.rating}
      </div>
      <div className="m-name">{p.name}</div>
      <div className="m-price">${p.price.toFixed(2)}</div>
    </div>
  )
}

/* ---------- 1. Overview: two long page mockups ---------- */
export function Overview() {
  return (
    <div className="sc-overview">
      <div className="ov-col a-rise">
        <img src="/images/showcase/full-page.jpg" alt="" className="ov-scroll" />
      </div>
      <div className="ov-col a-rise" style={d(0.15)}>
        <img src="/images/showcase/full-page.jpg" alt="" className="ov-scroll two" />
      </div>
    </div>
  )
}

/* ---------- 2. Logo with orange rays ---------- */
export function LogoBurst() {
  return (
    <div className="card sc-logo">
      <div className="rays">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} style={{ '--r': `${i * (360 / 14) + 8}deg`, animationDelay: `${0.35 + (i % 3) * 0.05}s` }} />
        ))}
      </div>
      <div className="logo-mark">
        <Logo size={64} />
      </div>
      <div className="logo-word">PLAYZONE</div>
    </div>
  )
}

/* ---------- 3. Hero ---------- */
export function HeroScene() {
  const items = [2, 6, 8, 10].map((id) => products.find((p) => p.id === id))
  return (
    <div className="card sc-hero">
      <img src="/images/sp5.png" alt="" className="hero-bg" />
      <div className="hero-shade" />
      <div className="hero-copy">
        <span className="m-pill a-up" style={d(0.4)}>● 10K+ Happy Customers</span>
        <h3 className="a-up" style={d(0.55)}>Get Ready For</h3>
        <h3 className="a-up" style={d(0.7)}>Best Performance</h3>
        <span className="m-btn a-up" style={d(0.9)}>Shop Collection <Arrow /></span>
      </div>
      <div className="hero-items">
        {items.map((p, i) => (
          <MiniCard key={p.id} p={p} delay={1.3 + i * 0.12} anim="blur-up" />
        ))}
      </div>
    </div>
  )
}

/* ---------- 4. Categories ---------- */
export function CategoryScene() {
  return (
    <div className="card sc-pad">
      <div className="m-head a-up">
        <h3>Shop By Product Category</h3>
        <span className="m-btn dark">Browse More <Arrow /></span>
      </div>
      <div className="cat-row">
        {categories.map((c, i) => (
          <div key={c.name} className="m-cat a-right" style={d(0.3 + i * 0.22)}>
            <img src={c.image} alt="" />
            <div>
              <b>{c.name}</b>
              <small>{c.text}</small>
            </div>
          </div>
        ))}
      </div>
      <h3 className="m-center a-up" style={d(1.6)}>
        Featured Gear <br /> For Peak Performance
      </h3>
    </div>
  )
}

/* ---------- 5. Featured gear with switching tabs ---------- */
const tabs = ['All', 'Helmet', 'Gloves', 'Pads', 'Balls', 'Shoes']
const tabOrder = ['Helmet', 'Gloves', 'Pads']

export function FeaturedScene() {
  const step = useStep(tabOrder.length, 1300, 600)
  const active = tabOrder[step]
  const list = products.filter((p) => p.type === active).slice(0, 4)

  return (
    <div className="card sc-pad sc-featured">
      <div className="m-tabs a-up">
        {tabs.map((t) => (
          <span key={t} className={t === active ? 'on' : ''}>{t}</span>
        ))}
      </div>
      <div className="m-grid" key={active}>
        {list.map((p, i) => (
          <MiniCard key={p.id} p={p} delay={i * 0.08} anim="pop" />
        ))}
      </div>
      <div className="m-promos a-up" style={d(0.5)}>
        <div className="m-promo dark">
          <div>
            <small>Up to 30% off</small>
            <b>Own Every Moment On The Court</b>
            <span className="m-btn">Shop The Collection <Arrow /></span>
          </div>
          <img src="/images/sp1.png" alt="" />
        </div>
        <div className="m-promo orange">
          <div>
            <small>Season sale</small>
            <b>Ready For Your Every Match</b>
            <span className="m-btn dark">Shop Deals <Arrow /></span>
          </div>
          <img src="/images/sp6.png" alt="" />
        </div>
      </div>
    </div>
  )
}

/* ---------- 6. Laptop lying on the grass ---------- */
export function LaptopScene() {
  return (
    <div className="sc-grass">
      <img src="/images/sp3.png" alt="" className="grass-bg" />
      <div className="g-camera">
        <div className="g-laptop">
          <div className="g-base">
            <div className="g-keys" />
            <div className="g-pad" />
          </div>
          <div className="g-lid">
            <div className="g-screen">
              <img src="/images/showcase/full-page.jpg" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- 7. Bringing better gear, numbers count up ---------- */
export function BetterScene() {
  const a = useCount(800)
  const b = useCount(30)
  const c = useCount(10)
  return (
    <div className="card sc-pad sc-better">
      <div className="bt-left">
        <h3 className="a-up" style={d(0.2)}>Bringing Better Gear <br /> To Every Game</h3>
        <p className="a-up" style={d(0.35)}>
          At PlayZone, we believe the right gear boosts your game, workout and training.
        </p>
        <span className="m-btn a-up" style={d(0.5)}>Learn More <Arrow /></span>
        <div className="bt-row">
          <img src="/images/sp13.png" alt="" className="a-up" style={d(0.6)} />
          <div className="a-up" style={d(0.7)}>
            <div className="bt-stars"><Star /><Star /><Star /><Star /><Star /> <b>4.9/5</b></div>
            <div className="bt-stats">
              <div><b>{a}+</b><small>Quality accessories</small></div>
              <div><b>{b}+</b><small>Top brands</small></div>
              <div><b>{c}K+</b><small>Satisfied players</small></div>
            </div>
          </div>
        </div>
      </div>
      <img src="/images/sp8.png" alt="" className="bt-photo a-right" style={d(0.3)} />
    </div>
  )
}

/* ---------- 8. Testimonials slider ---------- */
export function TestiScene() {
  const step = useStep(3, 1100, 900)
  const t = testimonials[step]
  return (
    <div className="card sc-pad sc-testi">
      <h3 className="m-center a-up">What Our Players Are Saying</h3>
      <p className="m-sub a-up" style={d(0.15)}>
        Real experiences from customers who found the right gear for their sport.
      </p>
      <div className="ts-row">
        {testimonials.map((x, i) => (
          <div
            key={x.name}
            className={`ts-img a-right ${i === step ? 'big' : ''}`}
            style={d(0.3 + i * 0.1)}
          >
            <img src={x.image} alt="" />
          </div>
        ))}
        <div className="ts-text a-up" style={d(step === 0 ? 0.8 : 0.1)} key={step}>
          <p>"{t.text}"</p>
          <div className="ts-who">
            <b>{t.name}</b>
            <span><Star /><Star /><Star /><Star /><Star /></span>
          </div>
          <div className="ts-nav">
            <span>‹</span>
            <span className="on">›</span>
            <em>
              <b>{String(step + 1).padStart(2, '0')}</b>/{String(testimonials.length).padStart(2, '0')}
            </em>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- 9. Footer with the big brand word ---------- */
export function FooterScene() {
  const cols = [
    ['Shop', 'Football', 'Cricket', 'Tennis', 'Footwear'],
    ['About', 'Our Story', 'Philosophy', 'Journal'],
    ['Help', 'Contact Us', 'Returns', 'FAQs', 'Track Order'],
  ]
  return (
    <div className="card sc-footer">
      <div className="ft-top">
        <div className="a-up" style={d(0.2)}>
          <div className="ft-brand"><Logo size={18} /> PLAYZONE</div>
          <small>Quality sports gear to help you train, play and perform at your best.</small>
        </div>
        {cols.map((c, i) => (
          <div key={c[0]} className="ft-col a-up" style={d(0.3 + i * 0.1)}>
            <b>{c[0]}</b>
            {c.slice(1).map((l) => <small key={l}>{l}</small>)}
          </div>
        ))}
      </div>
      <div className="ft-news a-up" style={d(0.7)}>
        <b>Newsletter</b>
        <div className="ft-input"><small>Your email address</small><span><Arrow /></span></div>
      </div>
      <div className="ft-word">
        <span>PLAYZONE</span>
      </div>
    </div>
  )
}
