import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { PRODUCTS, THUMB_VIEWS, PRODUCT_DETAILS, fmt } from '../data/products'

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const productId = Number(id)
  const product = PRODUCTS.find(p => p.id === productId)
  const [activeThumb, setActiveThumb] = useState(0)
  const [added, setAdded] = useState(false)
  const [wishlisted, setWishlisted] = useState(false)
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <div style={{ padding: "80px 24px", textAlign: "center" }}>
        <p style={{ fontFamily: "Lora,serif", fontSize: "18px", color: "#7A5C20" }}>Product not found.</p>
        <button onClick={() => navigate("/products")} style={{ marginTop: 16, fontFamily: "Lato,sans-serif", color: "#8B6010" }}>Back to Products</button>
      </div>
    )
  }

  const details = PRODUCT_DETAILS[productId]

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div style={{ background: "linear-gradient(180deg, #FDF3DC 0%, #F5E9C8 100%)", minHeight: "75vh" }}>
      {/* Breadcrumb */}
      <div className="product-detail__breadcrumb" style={{ borderBottom: "1px solid rgba(192,144,32,0.12)" }}>
        <button onClick={() => navigate("/")} className="product-detail__breadcrumb-btn" style={{ fontFamily: "Lato,sans-serif", color: "#9A7820" }}>Home</button>
        <span style={{ color: "rgba(155,120,32,0.4)", fontSize: 12 }}>›</span>
        <button onClick={() => navigate("/products")} className="product-detail__breadcrumb-btn" style={{ fontFamily: "Lato,sans-serif", color: "#9A7820" }}>Products</button>
        <span style={{ color: "rgba(155,120,32,0.4)", fontSize: 12 }}>›</span>
        <span className="product-detail__breadcrumb-current" style={{ fontFamily: "Lato,sans-serif", color: "#5C4010" }}>{product.name}</span>
      </div>

      <div className="product-detail__layout">
        {/* ── Left Sidebar: All Products ── */}
        <aside className="product-detail__sidebar">
          <h3 className="product-detail__sidebar-title" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>ALL PRODUCTS</h3>
          <div className="product-detail__sidebar-list" style={{ border: "1px solid rgba(192,144,32,0.18)", boxShadow: "0 4px 20px rgba(110,70,8,0.07)" }}>
            {PRODUCTS.map((p, idx) => {
              const active = p.id === productId
              return (
                <button
                  key={p.id}
                  onClick={() => { navigate(`/products/${p.id}`); setActiveThumb(0) }}
                  className="product-detail__sidebar-item"
                  style={{
                    background: active ? "linear-gradient(135deg,rgba(202,139,24,0.18),rgba(158,106,12,0.10))" : "#FFFCF4",
                    borderBottom: idx < PRODUCTS.length - 1 ? "1px solid rgba(192,144,32,0.1)" : "none",
                  }}
                >
                  {active && (
                    <div className="product-detail__sidebar-active-bar" style={{ background: "linear-gradient(to bottom,#F2D458,#B88018)" }} />
                  )}
                  <div className="product-detail__sidebar-thumb">
                    <img src={p.images?.[0] || p.image} alt={p.name} className="product-detail__sidebar-thumb-img" />
                  </div>
                  <div className="product-detail__sidebar-info">
                    <p className="product-detail__sidebar-name" style={{ fontFamily: "Lora,serif", color: active ? "#7A5208" : "#2C1F08" }}>{p.name}</p>
                    <p className="product-detail__sidebar-price" style={{ fontFamily: "Lato,sans-serif", color: active ? "#C09020" : "#9A7018" }}>{fmt(p.price)}</p>
                  </div>
                  {active && <div className="product-detail__sidebar-dot" style={{ background: "#C09020" }} />}
                </button>
              )
            })}
          </div>
          <button
            onClick={() => navigate("/products")}
            className="product-detail__back-all"
            style={{ fontFamily: "Lato,sans-serif", color: "#8B6010", background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.22)" }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
            </svg>
            All Products
          </button>
        </aside>

        {/* ── Main content ── */}
        <div className="product-detail__main">
          {/* Image gallery */}
          <div className="product-detail__gallery">
            <div
              className="product-detail__main-image"
              style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.2)", boxShadow: "0 10px 40px rgba(110,70,8,0.12)" }}
            >
              <img
                src={product.images?.[0] || product.image}
                alt={product.name}
                className="product-detail__main-img"
                style={{ objectPosition: THUMB_VIEWS[activeThumb].pos }}
              />
              <div className="product-detail__main-image-overlay" style={{ background: "linear-gradient(to bottom,transparent 60%,rgba(30,14,2,0.22) 100%)" }} />

              {product.discount > 0 && (
                <div className="product-detail__discount-badge" style={{ fontFamily: "Lato,sans-serif", background: "linear-gradient(135deg,#D4580A,#A83D06)", boxShadow: "0 2px 10px rgba(160,55,6,0.4)", letterSpacing: "0.05em" }}>
                  {product.discount}% OFF
                </div>
              )}

              <button
                onClick={() => setWishlisted(!wishlisted)}
                className="product-detail__wishlist"
                style={{ background: wishlisted ? "rgba(195,55,55,0.92)" : "rgba(255,255,255,0.88)", boxShadow: "0 2px 12px rgba(0,0,0,0.18)", transform: wishlisted ? "scale(1.1)" : "scale(1)" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill={wishlisted ? "white" : "none"} stroke={wishlisted ? "white" : "#9A7018"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>

              <div className="product-detail__view-label" style={{ fontFamily: "Lato,sans-serif", background: "rgba(18,9,1,0.65)", color: "rgba(232,200,80,0.85)", border: "1px solid rgba(192,144,32,0.25)" }}>
                {THUMB_VIEWS[activeThumb].label} View
              </div>
            </div>

            {/* Thumbnails */}
            <div className="product-detail__thumbs">
              {THUMB_VIEWS.map((view, i) => (
                <button
                  key={i}
                  onClick={() => setActiveThumb(i)}
                  className="product-detail__thumb"
                  style={{
                    border: `2px solid ${activeThumb === i ? "#C09020" : "rgba(192,144,32,0.15)"}`,
                    boxShadow: activeThumb === i ? "0 4px 14px rgba(180,120,15,0.32)" : "0 2px 6px rgba(110,70,8,0.06)",
                    transform: activeThumb === i ? "scale(1.03)" : "scale(1)",
                  }}
                >
                  <img src={product.images?.[0] || product.image} alt={`${product.name} view ${i+1}`} className="product-detail__thumb-img" style={{ objectPosition: view.pos }} />
                  {activeThumb !== i && (
                    <div className="product-detail__thumb-overlay" style={{ background: "rgba(255,252,244,0.28)" }} />
                  )}
                  <div className="product-detail__thumb-label" style={{ background: "rgba(18,9,1,0.55)", fontSize: "8.5px", letterSpacing: "0.06em", fontFamily: "Lato,sans-serif", color: activeThumb === i ? "#F0D040" : "rgba(220,185,100,0.65)" }}>
                    {view.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ── Product Info ── */}
          <div className="product-detail__info">
            <p className="product-detail__brand" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>SHIVPRATAP ARTS</p>
            <h1 className="product-detail__name" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#2C1A04", letterSpacing: "-0.01em" }}>{product.name}</h1>
            <p className="product-detail__category" style={{ fontFamily: "Lato,sans-serif", color: "#9A7018", letterSpacing: "0.06em" }}>{(product.categories?.[0] || product.category || '').toUpperCase()}</p>

            <div className="product-detail__divider" style={{ background: "linear-gradient(90deg,rgba(192,144,32,0.3),transparent)" }} />

            <p className="product-detail__desc" style={{ fontFamily: "Lato,sans-serif", color: "#6B5020", lineHeight: 1.85 }}>{product.description}</p>

            {/* Price row */}
            <div className="product-detail__price-row">
              {product.discount > 0 && (
                <span className="product-detail__original-price" style={{ fontFamily: "Lato,sans-serif", color: "#A08040" }}>{fmt(product.originalPrice ?? product.price)}</span>
              )}
              <span className="product-detail__price" style={{ fontFamily: "Lora,serif", color: "#B8700A" }}>{fmt(product.price)}</span>
              {product.discount > 0 && (
                <span className="product-detail__discount-tag" style={{ fontFamily: "Lato,sans-serif", background: "linear-gradient(135deg,#D4580A,#A83D06)", boxShadow: "0 2px 10px rgba(160,55,6,0.35)" }}>
                  {product.discount}% OFF
                </span>
              )}
            </div>

            {/* Badges */}
            <div className="product-detail__badges">
              {product.discount > 0 && (
                <span className="product-detail__badge product-detail__badge--sale" style={{ fontFamily: "Lato,sans-serif", background: "rgba(192,144,32,0.12)", color: "#8B6010", border: "1px solid rgba(192,144,32,0.28)" }}>
                  Special Sale
                </span>
              )}
              <span className="product-detail__badge" style={{ fontFamily: "Lato,sans-serif", background: "rgba(46,125,50,0.1)", color: "#2E7D32", border: "1px solid rgba(46,125,50,0.2)" }}>
                Handcrafted
              </span>
            </div>

            {/* Availability */}
            <div className="product-detail__availability">
              <div className="product-detail__availability-dot" style={{ background: "#2E7D32", boxShadow: "0 0 0 3px rgba(46,125,50,0.15)" }} />
              <span className="product-detail__availability-text" style={{ fontFamily: "Lato,sans-serif", color: "#2E7D32" }}>In Stock — Available Now</span>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="product-detail__cart-row">
              <div className="product-detail__qty" style={{ border: "1.5px solid rgba(192,144,32,0.3)", boxShadow: "0 2px 8px rgba(110,70,8,0.06)" }}>
                <button onClick={() => setQty(q => Math.max(1, q-1))} className="product-detail__qty-btn" style={{ fontFamily: "Lato,sans-serif", color: "#8B6010", fontSize: 18 }}>−</button>
                <span className="product-detail__qty-value" style={{ fontFamily: "Lato,sans-serif", color: "#2C1A04" }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="product-detail__qty-btn" style={{ fontFamily: "Lato,sans-serif", color: "#8B6010", fontSize: 18 }}>+</button>
              </div>
              <button
                onClick={handleAdd}
                className="product-detail__add-btn"
                style={{
                  fontFamily: "Lato,sans-serif",
                  background: added ? "linear-gradient(135deg,#2E7D32,#1B5E20)" : "linear-gradient(135deg,#CA8B18,#9E6A0C)",
                  boxShadow: added ? "0 4px 18px rgba(40,100,40,0.32)" : "0 4px 20px rgba(158,100,10,0.4)",
                  minWidth: 180,
                }}
              >
                {added ? "✓  ADDED TO CART" : "ADD TO CART"}
              </button>
            </div>

            {/* Product Specs */}
            <div className="product-detail__specs" style={{ border: "1px solid rgba(192,144,32,0.18)", boxShadow: "0 4px 18px rgba(110,70,8,0.06)" }}>
              <div className="product-detail__specs-header" style={{ background: "linear-gradient(135deg,rgba(192,144,32,0.1),rgba(158,106,12,0.06))", borderBottom: "1px solid rgba(192,144,32,0.12)" }}>
                <span style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>PRODUCT SPECIFICATIONS</span>
              </div>
              {details && ([
                ["Material",   details.material],
                ["Dimensions", details.dimensions],
                ["Weight",     details.weight],
                ["Finish",     details.finish],
                ["Origin",     details.origin],
              ] as const).map(([label, value], i, arr) => (
                <div
                  key={label}
                  className="product-detail__spec-row"
                  style={{ background: i % 2 === 0 ? "#FFFCF4" : "#FBF7EE", borderBottom: i < arr.length-1 ? "1px solid rgba(192,144,32,0.08)" : "none" }}
                >
                  <span className="product-detail__spec-label" style={{ fontFamily: "Lato,sans-serif", color: "#8B6010" }}>{label}</span>
                  <span className="product-detail__spec-value" style={{ fontFamily: "Lato,sans-serif", color: "#3D2808" }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Back link */}
            <button onClick={() => navigate("/products")} className="product-detail__back-link" style={{ fontFamily: "Lato,sans-serif", color: "#9A7820" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
              </svg>
              Back to Products
            </button>
          </div>
        </div>
      </div>

      {/* Related Products strip */}
      <div className="product-detail__related">
        <div className="product-detail__related-divider" style={{ background: "linear-gradient(90deg,transparent,rgba(192,144,32,0.3) 30%,rgba(192,144,32,0.3) 70%,transparent)" }} />
        <p className="product-detail__related-title" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>YOU MAY ALSO LIKE</p>
        <div className="product-detail__related-grid">
          {PRODUCTS.filter(p => p.id !== productId).map(p => (
            <div
              key={p.id}
              className="related-card"
              onClick={() => { navigate(`/products/${p.id}`); setActiveThumb(0); window.scrollTo({ top: 0, behavior: "smooth" }) }}
              style={{ background: "#FFFCF4", border: "1px solid rgba(200,160,40,0.12)", boxShadow: "0 3px 14px rgba(110,70,8,0.06)" }}
            >
              <div className="related-card__image-wrap">
                <img src={p.images?.[0] || p.image} alt={p.name} className="related-card__image" />
              </div>
              <div className="related-card__body">
                <p className="related-card__name" style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{p.name}</p>
                <p className="related-card__price" style={{ fontFamily: "Lora,serif", color: "#B8700A" }}>{fmt(p.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
