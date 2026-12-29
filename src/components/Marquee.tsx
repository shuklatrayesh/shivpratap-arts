import { MARQUEE_ITEMS } from '../data/products'

export default function Marquee() {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="marquee" style={{ background: "linear-gradient(180deg,#1A0D02,#221508)", borderTop: "1px solid rgba(200,155,30,0.15)", borderBottom: "1px solid rgba(200,155,30,0.15)" }}>
      <div className="marquee__track" style={{ width: "max-content", animation: "ticker 34s linear infinite", willChange: "transform" }}>
        {track.map((item, i) => (
          <div key={i} className="marquee__item">
            <span className="marquee__text" style={{ fontFamily: "Cinzel,serif", color: "rgba(218,178,82,0.58)" }}>{item}</span>
            <span style={{ color: "#C09020", fontSize: "8px", flexShrink: 0 }}>◆</span>
          </div>
        ))}
      </div>
    </div>
  )
}
