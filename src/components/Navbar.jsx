import { useState } from 'react'
import { Logo, Search, Heart, Cart, User, Menu, Close } from './Icons'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Categories', href: '#categories' },
  { label: 'Shop', href: '#shop' },
  { label: 'About', href: '#about' },
  { label: 'Support', href: '#footer' },
]

export default function Navbar({ cartCount, wishCount, onCart }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand">
          <Logo /> <span>PLAYZONE</span>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-icons">
          <button aria-label="Search"><Search /></button>
          <button aria-label="Wishlist" className="badge-wrap">
            <Heart />
            {wishCount > 0 && <span className="badge">{wishCount}</span>}
          </button>
          <button aria-label="Cart" className="badge-wrap" onClick={onCart}>
            <Cart />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
          <button aria-label="Account"><User /></button>
          <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
