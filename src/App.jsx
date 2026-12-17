import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Showcase from './components/Showcase'
import Categories from './components/Categories'
import FeaturedGear from './components/FeaturedGear'
import Performance from './components/Performance'
import BetterGear from './components/BetterGear'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import { products, typeDetails } from './data/products'
import './App.css'
import './styles/animations.css'
import './styles/shop.css'

export default function App() {
  // cart item: { key, id, size, qty } (same product in another size = separate line)
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [openId, setOpenId] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const addToCart = (id, size, qty = 1) => {
    const p = products.find((x) => x.id === id)
    const s = size !== undefined ? size : typeDetails[p.type]?.sizes[0] || null
    const key = `${id}-${s}`
    setCart((c) =>
      c.some((it) => it.key === key)
        ? c.map((it) => (it.key === key ? { ...it, qty: it.qty + qty } : it))
        : [...c, { key, id, size: s, qty }],
    )
    setToast({ name: p.name, image: p.image, n: Date.now() })
  }

  const setQty = (key, qty) =>
    setCart((c) => (qty <= 0 ? c.filter((it) => it.key !== key) : c.map((it) => (it.key === key ? { ...it, qty } : it))))
  const removeItem = (key) => setCart((c) => c.filter((it) => it.key !== key))

  const toggleWish = (id) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))

  // Hide the "added" message after a moment
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const closeModal = useCallback(() => setOpenId(null), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const shared = { wishlist, onLike: toggleWish, onAdd: addToCart, onOpen: setOpenId }
  const cartCount = cart.reduce((n, it) => n + it.qty, 0)
  const openProduct = products.find((p) => p.id === openId)

  return (
    <>
      <Navbar cartCount={cartCount} wishCount={wishlist.length} onCart={() => setCartOpen(true)} />
      <main>
        <Hero {...shared} />
        <Intro />
        <Showcase />
        <Categories />
        <FeaturedGear {...shared} />
        <Performance />
        <BetterGear />
        <Testimonials />
      </main>
      <Footer />

      {openProduct && (
        <ProductModal
          key={openProduct.id}
          product={openProduct}
          liked={wishlist.includes(openProduct.id)}
          onLike={toggleWish}
          onAdd={addToCart}
          onClose={closeModal}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        onQty={setQty}
        onRemove={removeItem}
        onClose={closeCart}
        onOpenProduct={(id) => {
          setCartOpen(false)
          setOpenId(id)
        }}
      />

      {toast && (
        <div className="toast" key={toast.n}>
          <img src={toast.image} alt="" />
          <span>
            <strong>Added to cart</strong>
            {toast.name}
          </span>
          <button
            onClick={() => {
              setToast(null)
              setOpenId(null)
              setCartOpen(true)
            }}
          >
            View Cart
          </button>
        </div>
      )}
    </>
  )
}
