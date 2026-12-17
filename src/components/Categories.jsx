import { Arrow } from './Icons'
import Reveal from './Reveal'
import { categories } from '../data/products'

export default function Categories() {
  return (
    <section id="categories" className="section container">
      <div className="section-head">
        <Reveal as="h2" type="up">Shop By Product Category</Reveal>
        <Reveal type="up" delay={0.1}>
          <a href="#shop" className="btn btn-dark btn-sm">
            Browse More <Arrow width={14} height={14} />
          </a>
        </Reveal>
      </div>

      <div className="category-grid">
        {categories.map((c, i) => (
          <Reveal as="a" type="right" delay={i * 0.15} href="#shop" key={c.name} className="category-card">
            <img src={c.image} alt={c.name} loading="lazy" />
            <div className="category-info">
              <h3>{c.name}</h3>
              <p>{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
