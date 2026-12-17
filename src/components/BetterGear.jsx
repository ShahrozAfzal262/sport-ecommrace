import { Arrow, Star } from './Icons'
import Reveal, { CountUp } from './Reveal'

export default function BetterGear() {
  return (
    <section className="section container better">
      <div className="better-left">
        <Reveal as="h2" type="up">
          Bringing Better Gear <br /> To Every Game
        </Reveal>
        <Reveal as="p" type="up" delay={0.1}>
          At PlayZone, we believe the right gear boosts your game, workout and training. That's why
          we offer quality sports accessories to elevate your performance.
        </Reveal>
        <Reveal type="up" delay={0.2}>
          <a href="#shop" className="btn btn-orange">
            Learn More <Arrow width={16} height={16} />
          </a>
        </Reveal>

        <div className="better-row">
          <Reveal type="zoom" delay={0.25}>
            <img src="/images/sp13.png" alt="Cricket ball" className="better-small" loading="lazy" />
          </Reveal>
          <Reveal type="up" delay={0.35}>
            <div className="rating-line">
              <Star /><Star /><Star /><Star /><Star /> <strong>4.9/5</strong>
            </div>
            <p className="muted">
              Whether you're into cricket, football or tennis, our gear is designed for comfort,
              control and confidence.
            </p>
            <div className="stats">
              <div><CountUp to={800} suffix="+" /><span>Quality accessories</span></div>
              <div><CountUp to={30} suffix="+" /><span>Top brands</span></div>
              <div><CountUp to={10} suffix="K+" /><span>Satisfied players</span></div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal type="right" delay={0.2} className="better-right">
        <img src="/images/sp8.png" alt="Tennis player on court" loading="lazy" />
      </Reveal>
    </section>
  )
}
