import { useState } from 'react'
import { Logo, Arrow } from './Icons'
import Reveal from './Reveal'

const columns = [
  { title: 'Shop', links: ['Football', 'Cricket', 'Tennis', 'Footwear', 'Accessories'] },
  { title: 'About', links: ['Our Story', 'Our Philosophy', 'Sustainability', 'Journal'] },
  { title: 'Help', links: ['Contact Us', 'Returns & Refunds', 'FAQs', 'Shipping & Delivery', 'Track Your Order'] },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (email) {
      setDone(true)
      setEmail('')
    }
  }

  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-top">
          <Reveal type="up" className="footer-brand">
            <a href="#home" className="brand light">
              <Logo /> <span>PLAYZONE</span>
            </a>
            <p>Your destination for quality sports gear and accessories designed to help you train, play and perform at your best.</p>
            <div className="socials">
              <span>Follow us on</span>
              {['f', 'in', 'x', 'ig'].map((s) => (
                <a key={s} href="#footer" aria-label={s}>{s}</a>
              ))}
            </div>
          </Reveal>

          {columns.map((c, i) => (
            <Reveal key={c.title} type="up" delay={0.1 + i * 0.1} className="footer-col">
              <h4>{c.title}</h4>
              {c.links.map((l) => (
                <a key={l} href="#footer">{l}</a>
              ))}
            </Reveal>
          ))}
        </div>

        <Reveal type="up" delay={0.2} className="newsletter">
          <h4>Newsletter</h4>
          <p>Follow us for new arrivals, exclusive offers and the latest sports inspiration.</p>
          <form onSubmit={submit}>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" aria-label="Subscribe"><Arrow width={16} height={16} /></button>
          </form>
          {done && <small className="thanks">Thanks for subscribing!</small>}
        </Reveal>

        {/* Giant word rises up from below when it scrolls into view */}
        <Reveal type="rise" className="footer-big">
          <span className="footer-big-word">PLAYZONE</span>
        </Reveal>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PlayZone. All rights reserved.</span>
          <div>
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
