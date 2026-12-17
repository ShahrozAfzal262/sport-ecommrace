import { Arrow } from './Icons'
import Reveal from './Reveal'

export default function PromoBanners() {
  return (
    <div className="promo-grid">
      <Reveal type="up" className="promo promo-dark">
        <div className="promo-text">
          <span className="promo-label">Up to 30% off</span>
          <h3>Own Every Moment On The Court</h3>
          <p>Level up your tennis game with gear built for speed and control.</p>
          <a href="#shop" className="btn btn-orange btn-sm">
            Shop The Collection <Arrow width={14} height={14} />
          </a>
        </div>
        <img src="/images/sp1.png" alt="Tennis player serving" loading="lazy" />
      </Reveal>

      <Reveal type="up" delay={0.15} className="promo promo-orange">
        <div className="promo-text">
          <span className="promo-label">Season sale</span>
          <h3>Ready For Your Every Match</h3>
          <p>Football essentials for training days and big match nights.</p>
          <a href="#shop" className="btn btn-dark btn-sm">
            Shop Deals <Arrow width={14} height={14} />
          </a>
        </div>
        <img src="/images/sp6.png" alt="Football players" loading="lazy" />
      </Reveal>
    </div>
  )
}
