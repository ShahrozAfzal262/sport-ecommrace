import { useEffect } from 'react'
import { Close, Cart } from './Icons'
import { products } from '../data/products'

// Side panel that lists what is in the cart
export default function CartDrawer({ open, items, onQty, onRemove, onClose, onOpenProduct }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const rows = items.map((it) => ({ ...it, p: products.find((p) => p.id === it.id) }))
  const subtotal = rows.reduce((sum, r) => sum + r.p.price * r.qty, 0)
  const count = rows.reduce((n, r) => n + r.qty, 0)
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 5

  return (
    <div className={`drawer-wrap ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label="Shopping cart">
        <div className="drawer-head">
          <h3>Your Cart ({count})</h3>
          <button onClick={onClose} aria-label="Close cart"><Close /></button>
        </div>

        {rows.length === 0 ? (
          <div className="drawer-empty">
            <Cart width={40} height={40} />
            <p>Your cart is empty</p>
            <a href="#shop" className="btn btn-orange btn-sm" onClick={onClose}>Start Shopping</a>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {rows.map((r) => (
                <div className="drawer-item" key={r.key}>
                  <button className="drawer-img" onClick={() => onOpenProduct(r.id)}>
                    <img src={r.p.image} alt={r.p.name} className={r.p.fill ? 'fill' : ''} />
                  </button>
                  <div className="drawer-info">
                    <strong>{r.p.name}</strong>
                    {r.size && <span>Size: {r.size}</span>}
                    <div className="qty small">
                      <button onClick={() => onQty(r.key, r.qty - 1)} aria-label="Less">−</button>
                      <span>{r.qty}</span>
                      <button onClick={() => onQty(r.key, r.qty + 1)} aria-label="More">+</button>
                    </div>
                  </div>
                  <div className="drawer-right">
                    <strong>${(r.p.price * r.qty).toFixed(2)}</strong>
                    <button onClick={() => onRemove(r.key)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-foot">
              <div className="drawer-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="drawer-line">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <small className="drawer-note">Add ${(100 - subtotal).toFixed(2)} more for free shipping</small>
              )}
              <div className="drawer-line total"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
              <button className="btn btn-orange drawer-checkout">Checkout</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
