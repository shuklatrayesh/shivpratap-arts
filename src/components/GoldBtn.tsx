import { useState, type ReactNode } from 'react'

export default function GoldBtn({ children, onClick, outline = false, fullWidth = false, type = 'button' }: { children: ReactNode; onClick?: () => void; outline?: boolean; fullWidth?: boolean; type?: 'button' | 'submit' | 'reset' }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className={fullWidth ? "gold-btn gold-btn--full" : "gold-btn"}
      style={{
        fontFamily: "Lato,sans-serif",
        ...(outline ? {
          background: "transparent", color: hov ? "#2C1A04" : "#3D2808",
          border: `1.5px solid ${hov ? "rgba(44,26,4,0.7)" : "rgba(44,26,4,0.45)"}`,
          boxShadow: hov ? "0 4px 20px rgba(44,26,4,0.18)" : "none",
        } : {
          background: hov ? "linear-gradient(135deg,#DE9C1C,#B87C12)" : "linear-gradient(135deg,#CA8B18,#9E6A0C)",
          color: "white", border: "none",
          boxShadow: hov ? "0 6px 28px rgba(200,128,14,0.5),0 2px 8px rgba(100,60,8,0.22)" : "0 4px 20px rgba(158,106,12,0.38)",
        }),
        transform: hov ? "translateY(-1px)" : "translateY(0)",
      }}
    >{children}</button>
  )
}

export function GoldBtnLight({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="gold-btn"
      style={{ fontFamily: "Lato,sans-serif", color: "white", background: hov ? "linear-gradient(135deg,#DE9C1C,#B87C12)" : "linear-gradient(135deg,#CA8B18,#9E6A0C)", boxShadow: hov ? "0 6px 28px rgba(200,128,14,0.5)" : "0 4px 20px rgba(158,106,12,0.4)", transform: hov ? "translateY(-1px)" : "translateY(0)" }}
    >{children}</button>
  )
}
