import { Shield, Truck, Medal, Bolt } from './Icons'
import Reveal, { CountUp } from './Reveal'

const features = [
  { icon: <Medal />, title: 'Premium Quality', text: 'Our gear is tested by athletes and built to last season after season.', color: 'blue' },
  { icon: <Truck />, title: 'Fast & Reliable Delivery', text: 'Quick dispatch and safe packaging so your gear arrives ready to play.', color: 'orange' },
  { icon: <Bolt />, title: 'Made For Every Player', text: 'From beginners to pros, find the right fit for your level and style.', color: 'green' },
]

export default function Performance() {
  return (
    <section id="about" className="section container">
      <div className="section-head align-end">
        <Reveal as="h2" type="up">
          Designed For Better <br /> Performance
        </Reveal>
        <Reveal type="right" delay={0.15} className="happy">
          <div className="avatars">
            <img src="/images/sp8.png" alt="" />
            <img src="/images/sp7.png" alt="" />
            <img src="/images/sp6.png" alt="" />
          </div>
          <p>
            <strong>950K+ Happy Customers</strong>
            <br />
            Trusted by players to deliver comfort, durability and real performance.
          </p>
        </Reveal>
      </div>

      <div className="perf-grid">
        <Reveal type="zoom" className="perf-card" style={{ backgroundImage: 'url(/images/sp3.png)' }}>
          <div className="perf-overlay">
            <Shield />
            <h3>Gear For Every Game</h3>
            <div className="perf-stats">
              <div><CountUp to={18} suffix="K+" /><span>Quality products</span></div>
              <div><CountUp to={24} suffix="H" /><span>Fast dispatch</span></div>
            </div>
          </div>
        </Reveal>
        <Reveal type="zoom" delay={0.15} className="perf-card" style={{ backgroundImage: 'url(/images/sp4.png)' }}>
          <div className="perf-overlay">
            <Shield />
            <h3>Secure Shopping</h3>
            <p>Buy 2, save more. Limited time bundle offer on all football gear.</p>
          </div>
        </Reveal>
      </div>

      <div className="feature-grid">
        {features.map((f, i) => (
          <Reveal key={f.title} type="up" delay={i * 0.12} className={`feature-card ${f.color}`}>
            <span className="feature-icon">{f.icon}</span>
            <h4>{f.title}</h4>
            <p>{f.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
