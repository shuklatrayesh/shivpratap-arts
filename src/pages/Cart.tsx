import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import GoldBtn from '../components/GoldBtn'
import { fmt } from '../data/products'

export default function Cart() {
  const navigate = useNavigate()
  const { cart, removeFromCart } = useCart()
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  if (cart.length === 0) {
    return (
      <div className="cart-empty" style={{ background: "linear-gradient(180deg, #FDF3DC 0%, #F5E9C8 100%)", minHeight: "75vh" }}>
        <div className="cart-empty__icon" style={{ background: "linear-gradient(135deg,#F2D458,#BE8C18)", boxShadow: "0 8px 32px rgba(180,130,15,0.28)" }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="rgba(55,28,3,0.8)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <h2 className="cart-empty__title" style={{ fontFamily: "Cinzel,serif", color: "#3D2208" }}>Your Cart Is Empty</h2>
        <p className="cart-empty__text" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20", fontWeight: 300, lineHeight: 1.7 }}>
          You haven't added any products to your cart yet.
        </p>
        <GoldBtn onClick={() => navigate("/products")}>EXPLORE PRODUCTS</GoldBtn>
      </div>
    )
  }

  return (
    <div style={{ background: "linear-gradient(180deg,#FDF3DC 0%,#F5E9C8 100%)", minHeight: "72vh" }}>
      <div className="cart-page">
        <h1 className="cart-page__title" style={{ fontFamily: "Cinzel,serif", fontWeight: 700, color: "#3D2208" }}>Your Cart</h1>
        <p className="cart-page__count" style={{ fontFamily: "Lato,sans-serif", color: "#9A7018" }}>{cart.length} item{cart.length !== 1 ? "s" : ""}</p>
        <div className="cart-page__items">
          {cart.map(item => (
            <div key={item.id} className="cart-item" style={{ background: "#FFFCF4", border: "1px solid rgba(200,160,40,0.14)", boxShadow: "0 2px 14px rgba(110,70,8,0.06)" }}>
              <img src={item.image} alt={item.name} className="cart-item__image" />
              <div className="cart-item__info">
                <h4 className="cart-item__name" style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{item.name}</h4>
                <p className="cart-item__qty" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20" }}>Qty: {item.qty}</p>
              </div>
              <div className="cart-item__right">
                <p className="cart-item__price" style={{ fontFamily: "Lora,serif", color: "#B8700A", fontSize: "16px" }}>{fmt(item.price * item.qty)}</p>
                <button onClick={() => removeFromCart(item.id)} className="cart-item__remove" style={{ fontFamily: "Lato,sans-serif", color: "#9A7018" }}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-summary" style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.2)", boxShadow: "0 4px 22px rgba(110,70,8,0.08)" }}>
          <div className="cart-summary__total-row" style={{ borderBottom: "1px solid rgba(192,144,32,0.18)" }}>
            <span style={{ fontFamily: "Lato,sans-serif", color: "#5C4010", fontWeight: 600 }}>Order Total</span>
            <span className="cart-summary__total" style={{ fontFamily: "Lora,serif", color: "#B8700A" }}>{fmt(total)}</span>
          </div>
          <GoldBtn fullWidth>PROCEED TO CHECKOUT</GoldBtn>
        </div>
      </div>
    </div>
  )
}
