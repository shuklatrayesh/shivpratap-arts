import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { fmt } from '../data/products'
import type { Product } from '../types/types'

export default function ProductCard({ product }: { product: Product }) {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [hov, setHov] = useState(false)
  const [added, setAdded] = useState(false)
  const [wishlisted, setWishlisted] = useState(false)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  const handleView = () => navigate(`/products/${product.id}`)

  return (
    <div
      className="product-card"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "#FFFCF4",
        border: `1px solid ${hov ? "rgba(192,144,32,0.32)" : "rgba(200,160,40,0.1)"}`,
        boxShadow: hov ? "0 18px 52px rgba(110,70,8,0.18),0 6px 18px rgba(110,70,8,0.10)" : "0 4px 22px rgba(110,70,8,0.07),0 1px 4px rgba(110,70,8,0.05)",
        transform: hov ? "translateY(-5px)" : "translateY(0)",
        transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div className="product-card__image-wrap" onClick={handleView}>
        <img
          src={product.images?.[0] || product.image}
          alt={product.name}
          className="product-card__image"
          style={{ transform: hov ? "scale(1.07)" : "scale(1)", transition: "transform 0.55s cubic-bezier(0.22,1,0.36,1)" }}
        />
        <div className="product-card__image-overlay" style={{ background: "linear-gradient(to top,rgba(30,14,2,0.4) 0%,transparent 55%)" }} />
        <div className="product-card__view-overlay" style={{ background: "rgba(30,14,2,0.28)" }}>
          <span className="product-card__view-label" style={{ fontFamily: "Lato,sans-serif", background: "rgba(255,248,220,0.92)", color: "#6B4A10" }}>VIEW DETAILS</span>
        </div>

        <button
          onClick={e => { e.stopPropagation(); setWishlisted(!wishlisted) }}
          className="product-card__wishlist"
          style={{ background: wishlisted ? "rgba(195,55,55,0.92)" : "rgba(255,255,255,0.82)", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", transform: wishlisted ? "scale(1.1)" : "scale(1)" }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill={wishlisted ? "white" : "none"} stroke={wishlisted ? "white" : "#9A7018"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {product.saleLabel && (
          <div className="product-card__sale-label" style={{ fontFamily: "Lato,sans-serif", letterSpacing: "0.08em", background: "linear-gradient(135deg,#9B1C1C,#7B1212)", boxShadow: "0 2px 10px rgba(120,20,20,0.4)" }}>
            {product.saleLabel}
          </div>
        )}
        {product.discount > 0 && (
          <div className="product-card__badge" style={{ fontFamily: "Lato,sans-serif", letterSpacing: "0.06em", background: "linear-gradient(135deg,#D4580A,#A83D06)", boxShadow: "0 2px 10px rgba(160,55,6,0.4)" }}>
            {product.discount}% OFF
          </div>
        )}
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name" onClick={handleView} style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{product.name}</h3>
        <p className="product-card__desc" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20", lineHeight: 1.65 }}>{product.description}</p>
        <div className="product-card__price-row">
          {product.discount > 0 && <span className="product-card__original-price" style={{ fontFamily: "Lato,sans-serif", color: "#A08040" }}>{fmt(product.originalPrice ?? product.price)}</span>}
          <span className="product-card__price" style={{ fontFamily: "Lora,serif", color: "#B8700A" }}>{fmt(product.price)}</span>
          <span className="product-card__available" style={{ background: "#EBF7EB", color: "#2E7D32", fontFamily: "Lato,sans-serif" }}>Available</span>
        </div>
        <button
          onClick={handleAdd}
          className="product-card__add-btn"
          style={{ fontFamily: "Lato,sans-serif", color: "white", background: added ? "linear-gradient(135deg,#2E7D32,#1B5E20)" : "linear-gradient(135deg,#CA8B18,#9E6A0C)", boxShadow: added ? "0 3px 12px rgba(40,100,40,0.3)" : "0 3px 14px rgba(158,100,10,0.32)" }}
        >
          {added ? "✓  ADDED TO CART" : "ADD TO CART"}
        </button>
      </div>
    </div>
  )
}
