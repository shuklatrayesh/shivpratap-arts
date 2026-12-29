import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "About Us", path: "/about" },
  { label: "Our Team", path: "/team" },
  { label: "Wall of Fame", path: "/wall" },
  { label: "Blogs", path: "/blogs" },
  { label: "Franchise", path: "/franchise" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { cartCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      className="navbar"
      style={{ background: "linear-gradient(180deg,#1A0D02 0%,#221508 100%)", borderBottom: "1px solid rgba(200,155,32,0.22)", boxShadow: "0 2px 28px rgba(0,0,0,0.45),0 1px 0 rgba(200,155,30,0.15)" }}
    >
      <div className="navbar__inner">
        {/* Logo */}
        <button onClick={() => navigate("/")} className="navbar__logo">
          <div className="navbar__logo-icon">
            <img
              src="/logo-home.svg"
              alt="Shivpratap Arts Logo"
              style={{ height: '52px', objectFit: 'contain' }}
              onError={(e) => {
                ;(e.currentTarget as HTMLImageElement).src = '/logo.svg'
              }}
            />
          </div>
          <div className="navbar__logo-text">
            <div style={{ fontFamily: "Cinzel,serif", fontSize: "13px", letterSpacing: "0.14em", color: "#E8C840", fontWeight: 700, lineHeight: 1.15, textShadow: "0 2px 10px rgba(0,0,0,0.4)" }}>SHIVPRATAP ARTS</div>
            <div style={{ fontFamily: "Cinzel,serif", fontSize: "10.5px", letterSpacing: "0.24em", color: "#D4A838", fontWeight: 700, lineHeight: 1.2, marginTop: "2px" }}>& HANDICRAFTS</div>
          </div>
        </button>

        {/* Desktop links */}
        <div className="navbar__links">
          {NAV_LINKS.map(link => {
            const active = location.pathname === link.path
            return (
              <button
                key={link.label}
                onClick={() => navigate(link.path)}
                className="navbar__link"
                style={{
                  fontFamily: "Lato,sans-serif",
                  color: active ? "#E8C038" : "#C89E38",
                  fontWeight: active ? 700 : 500,
                  letterSpacing: "0.025em",
                  whiteSpace: "nowrap"
                }}
              >
                <span className="navbar__link-text">{link.label}</span>
                <span
                  className="navbar__link-underline"
                  style={{ background: "linear-gradient(90deg,transparent,#E8C038,transparent)", opacity: active ? 1 : 0, transform: active ? "scaleX(1)" : "scaleX(0)" }}
                />
              </button>
            )
          })}
        </div>

        {/* Right side */}
        <div className="navbar__right">
          <div
            className="navbar__search"
            onClick={() => {
              const input = document.getElementById('navbar-search-input')
              input?.focus()
            }}
          >
            <svg className="navbar__search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="navbar-search-input"
              placeholder="Search products..."
              className="navbar__search-input"
              style={{ fontFamily: "Lato,sans-serif" }}
            />
          </div>

          <button onClick={() => navigate("/cart")} className="navbar__cart-btn" title="Cart">
            <svg className="navbar__cart-icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && (
              <span className="navbar__cart-count" style={{ fontSize: "9px", background: "#D4560A" }}>{cartCount}</span>
            )}
          </button>

          <button onClick={() => setMenuOpen(!menuOpen)} className="navbar__menu-btn" title="Menu">
            <svg className="navbar__menu-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
              }
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile-menu" style={{ background: "#180B02", borderColor: "rgba(200,155,30,0.22)" }}>
          <div className="navbar__mobile-grid">
            {NAV_LINKS.map(link => (
              <button
                key={link.label}
                onClick={() => { navigate(link.path); setMenuOpen(false) }}
                className="navbar__mobile-link"
                style={{
                  fontFamily: "Lato,sans-serif",
                  color: location.pathname === link.path ? "#E8C038" : "#C89E38",
                  fontWeight: location.pathname === link.path ? 700 : 500,
                  background: location.pathname === link.path ? "rgba(232,192,56,0.1)" : "transparent"
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
