import type { Testimonial } from '../types/types'

export default function AchievementCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div
      className="achievement-card"
      style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.14)", boxShadow: "0 4px 22px rgba(110,70,8,0.07)" }}
    >
      <div className="achievement-card__quote-mark" style={{ color: "rgba(192,144,32,0.1)", fontFamily: "Georgia,serif" }}>"</div>
      <div className="achievement-card__stars">
        {Array.from({ length: testimonial.rating }).map((_, j) => (
          <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="#D4A020">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>
      <p className="achievement-card__quote" style={{ fontFamily: "Lora,serif", color: "#5C4015", lineHeight: 1.78 }}>"{testimonial.quote}"</p>
      <div className="achievement-card__divider" style={{ background: "linear-gradient(90deg,rgba(192,144,32,0.2),transparent)" }} />
      <div className="achievement-card__author">
        <div
          className="achievement-card__avatar"
          style={{ background: `linear-gradient(135deg,${testimonial.color}dd,${testimonial.color}77)`, fontFamily: "Cinzel,serif" }}
        >{testimonial.initials}</div>
        <div>
          <div className="achievement-card__name" style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{testimonial.name}</div>
          <div className="achievement-card__location" style={{ fontFamily: "Lato,sans-serif", color: "#9A7820" }}>{testimonial.location} · {testimonial.product}</div>
        </div>
      </div>
    </div>
  )
}
