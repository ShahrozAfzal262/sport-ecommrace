import { Arrow } from './Icons'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="home" className="hero container">
      <Reveal type="zoom" className="hero-box" style={{ backgroundImage: 'url(/images/sp5.png)' }}>
        <div className="hero-content">
          <Reveal as="span" type="up" delay={0.3} className="pill">
            <span className="dot" /> 10K+ Happy Customers
          </Reveal>
          <h1>
            <Reveal as="span" type="blur" delay={0.45} className="line">Get Ready For</Reveal>
            <Reveal as="span" type="blur" delay={0.6} className="line">Best Performance</Reveal>
          </h1>
          <Reveal as="p" type="up" delay={0.75}>
            Discover premium sports gear designed to support every movement, every workout and every
            game. Built for comfort, made to perform.
          </Reveal>
          <Reveal type="up" delay={0.9}>
            <a href="#shop" className="btn btn-orange">
              Shop Collection <Arrow width={16} height={16} />
            </a>
          </Reveal>
        </div>

        <div className="hero-bottom">
          <Reveal as="h3" type="up" delay={1}>
            Gear Up <br /> With Confidence
          </Reveal>
        </div>
      </Reveal>
    </section>
  )
}
