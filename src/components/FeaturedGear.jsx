import { useState } from 'react'
import ProductCard from './ProductCard'
import PromoBanners from './PromoBanners'
import Reveal from './Reveal'
import { products, filters } from '../data/products'

export default function FeaturedGear({ wishlist, onLike, onAdd, onOpen }) {
  const [active, setActive] = useState('All')
  const list = active === 'All' ? products : products.filter((p) => p.type === active)

  // Show the first 4 products, then the promo banners, then the rest (same as the design)
  const first = list.slice(0, 4)
  const rest = list.slice(4)

  // Cards come in one after another (the delay repeats every row of 4)
  const card = (p, i) => (
    <Reveal key={p.id} type="blur" delay={(i % 4) * 0.1}>
      <ProductCard product={p} liked={wishlist.includes(p.id)} onLike={onLike} onAdd={onAdd} onOpen={onOpen} />
    </Reveal>
  )

  return (
    <section id="shop" className="section container">
      <Reveal as="h2" type="up" className="center-title">
        Featured Gear <br /> For Peak Performance
      </Reveal>

      <Reveal type="up" delay={0.1} className="tabs">
        {filters.map((f) => (
          <button
            key={f}
            className={`tab ${active === f ? 'active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </Reveal>

      {/* key = active filter, so the cards animate again when the filter changes */}
      <div className="product-grid" key={`a-${active}`}>{first.map(card)}</div>
      <PromoBanners />
      {rest.length > 0 && (
        <div className="product-grid" key={`b-${active}`}>{rest.map(card)}</div>
      )}
    </section>
  )
}
