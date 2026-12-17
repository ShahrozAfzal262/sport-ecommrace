import { useEffect, useState } from 'react'
import { Heart, Star, Cart, Close, Truck, Shield, Medal } from './Icons'
import { typeDetails } from '../data/products'

// Popup with the full product details. Opens when a product is clicked.
export default function ProductModal({ product, liked, onLike, onAdd, onClose }) {
  const info = typeDetails[product.type] || { sizes: [], desc: '', features: [] }
  const [size, setSize] = useState(info.sizes[0] || null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  // Close with Escape, and stop the page behind from scrolling
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const body = document.body
    const old = { overflow: body.style.overflow, pad: body.style.paddingRight }
    // keep the page from shifting when the scrollbar disappears
    const bar = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (bar > 0) body.style.paddingRight = `${bar}px`
    return () => {
      window.removeEventListener('keydown', onKey)
      body.style.overflow = old.overflow
      body.style.paddingRight = old.pad
    }
  }, [onClose])

  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0

  const add = () => {
    onAdd(product.id, size, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <Close />
        </button>

        <div className={`modal-img ${product.fill ? 'fill' : ''}`}>
          {product.tag && <span className="product-tag">{product.tag}</span>}
          <img src={product.image} alt={product.name} />
        </div>

        <div className="modal-info">
          <span className="modal-type">{product.type}</span>
          <h2>{product.name}</h2>

          <div className="modal-rating">
            <Star /><Star /><Star /><Star /><Star />
            <strong>{product.rating}</strong>
            <span>(120+ reviews)</span>
          </div>

          <div className="modal-price">
            <strong>${product.price.toFixed(2)}</strong>
            {product.oldPrice && (
              <>
                <s>${product.oldPrice.toFixed(2)}</s>
                <span className="off">-{off}%</span>
              </>
            )}
          </div>

          <p className="modal-desc">{info.desc}</p>

          {info.sizes.length > 0 && (
            <div className="modal-block">
              <h5>Size</h5>
              <div className="sizes">
                {info.sizes.map((s) => (
                  <button
                    key={s}
                    className={`size ${size === s ? 'on' : ''}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="modal-block">
            <h5>Quantity</h5>
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="More">+</button>
            </div>
          </div>

          <div className="modal-actions">
            <button className={`btn btn-orange modal-add ${added ? 'done' : ''}`} onClick={add}>
              <Cart width={18} height={18} />
              {added ? 'Added to Cart ✓' : `Add to Cart · $${(product.price * qty).toFixed(2)}`}
            </button>
            <button
              className={`modal-like ${liked ? 'liked' : ''}`}
              onClick={() => onLike(product.id)}
              aria-label="Add to wishlist"
            >
              <Heart filled={liked} />
            </button>
          </div>

          <ul className="modal-features">
            {info.features.map((f) => (
              <li key={f}>✓ {f}</li>
            ))}
          </ul>

          <div className="modal-perks">
            <div><Truck /><span>Fast delivery<br /><small>2–4 working days</small></span></div>
            <div><Shield /><span>Easy returns<br /><small>Within 14 days</small></span></div>
            <div><Medal /><span>Genuine gear<br /><small>Quality checked</small></span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
