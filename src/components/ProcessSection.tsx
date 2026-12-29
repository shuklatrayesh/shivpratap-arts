import { useState } from 'react'
import OrnamentDivider from './OrnamentDivider'
import { PROCESS_STEPS } from '../data/products'

export default function ProcessSection() {
  const [hovIdx, setHovIdx] = useState<number | null>(null)
  return (
    <section className="process-section" style={{ background: "#FFFDF6" }}>
      <div className="process-section__border-top" style={{ background: "linear-gradient(90deg,transparent,rgba(192,144,32,0.25),transparent)" }} />
      <div className="process-section__border-bottom" style={{ background: "linear-gradient(90deg,transparent,rgba(192,144,32,0.25),transparent)" }} />

      <div className="process-section__inner">
        <div className="process-section__header">
          <p className="process-section__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>HOW WE CREATE</p>
          <h2 className="process-section__title" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#3D2208", letterSpacing: "-0.01em" }}>The Artisan Process</h2>
        </div>
        <OrnamentDivider />

        <div className="process-section__connector" style={{ marginTop: "3.5rem" }}>
          <div className="process-section__connector-line" style={{ background: "linear-gradient(90deg,transparent,rgba(192,144,32,0.4) 20%,rgba(192,144,32,0.6) 50%,rgba(192,144,32,0.4) 80%,transparent)" }} />
        </div>

        <div className="process-section__grid">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.num}
              className="process-card"
              onMouseEnter={() => setHovIdx(i)}
              onMouseLeave={() => setHovIdx(null)}
              style={{
                background: hovIdx === i ? "#FFFCF4" : "transparent",
                border: `1px solid ${hovIdx === i ? "rgba(192,144,32,0.3)" : "transparent"}`,
                boxShadow: hovIdx === i ? "0 12px 40px rgba(110,70,8,0.10)" : "none",
                transform: hovIdx === i ? "translateY(-4px)" : "translateY(0)",
              }}
            >
              <div
                className="process-card__icon"
                style={{
                  background: hovIdx === i ? "linear-gradient(135deg,#F2D458,#B88018)" : "linear-gradient(135deg,#F5E8C2,#D4A843)",
                  boxShadow: hovIdx === i ? "0 6px 22px rgba(180,120,15,0.38),0 0 0 6px rgba(192,144,32,0.1)" : "0 4px 14px rgba(180,120,15,0.18)",
                  transition: "all 0.3s ease",
                }}
              >
                <span style={{ fontFamily: "Cinzel,serif", fontSize: "15px", fontWeight: 700, color: hovIdx === i ? "#2C1A04" : "#6B4A10" }}>{step.num}</span>
              </div>
              <div className="process-card__symbol" style={{ color: hovIdx === i ? "#C09020" : "#B8922E" }}>{step.symbol}</div>
              <h4 className="process-card__title" style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{step.title}</h4>
              <p className="process-card__desc" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20", lineHeight: 1.75 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
