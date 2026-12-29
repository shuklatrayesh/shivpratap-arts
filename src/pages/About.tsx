import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import OrnamentDivider from '../components/OrnamentDivider'
import GoldBtn from '../components/GoldBtn'

const STATS = [
  { value: "2018", label: "Founded" }, { value: "50+", label: "Master Artisans" },
  { value: "1200+", label: "Pieces Created" }, { value: "8", label: "States Served" },
]
const VALUES = [
  { icon: "⚒", title: "Authentic Craft",    desc: "Every piece is hand-sculpted using centuries-old techniques passed down through generations of master artisans." },
  { icon: "♛", title: "Royal Heritage",     desc: "We draw inspiration from the Maratha dynasty and India's rich cultural legacy to honour our glorious past." },
  { icon: "✦", title: "Living Tradition",   desc: "Our work keeps ancient art forms alive, ensuring India's artistic heritage thrives for centuries to come." },
]
const TIMELINE = [
  { year: "2018", event: "Founded with a single workshop in Pune with 3 artisans and a dream." },
  { year: "2019", event: "Crossed 100 happy customers across Maharashtra within 12 months." },
  { year: "2020", event: "Launched wholesale partnerships with 15 heritage stores across India." },
  { year: "2022", event: "Opened our dedicated gallery showroom welcoming walk-in collectors." },
  { year: "2024", event: "Franchise network expanded to 5 cities with 20+ franchise partners." },
  { year: "2026", event: "Serving 1200+ art collectors across 8 states with 50+ artisans." },
]

export default function About() {
  const navigate = useNavigate()
  return (
    <div style={{ background: "linear-gradient(180deg,#FDF3DC 0%,#F5E9C8 100%)", minHeight: "72vh" }}>
      <PageHeader eyebrow="OUR STORY" title="About Us" subtitle="Guardians of India's timeless artistic tradition." />

      <div className="about-page__inner">
        {/* Story */}
        <div className="about-page__story">
          <div>
            <p className="about-page__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>WHO WE ARE</p>
            <h2 className="about-page__heading" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#3D2208" }}>
              Crafting Heritage,<br />One Sculpture at a Time
            </h2>
            <p className="about-page__text" style={{ fontFamily: "Lato,sans-serif", color: "#6B5020", lineHeight: 1.85 }}>
              Shivpratap Arts was born from a deep reverence for India's artistic heritage. Founded in 2018 in Pune, we began with a single workshop and a mission — to bring museum-quality traditional Indian sculptures into the homes of those who cherish their culture.
            </p>
            <p className="about-page__text" style={{ fontFamily: "Lato,sans-serif", color: "#6B5020", lineHeight: 1.85 }}>
              Today, our collective of over 50 master artisans crafts each piece by hand, blending traditional techniques with contemporary aesthetics. From Shivaji Maharaj murtis to intricate heritage panels, every creation carries a story of devotion and skill.
            </p>
            <GoldBtn onClick={() => navigate("/products")}>EXPLORE OUR WORK</GoldBtn>
          </div>
          <div className="about-page__image-wrap">
            <div className="about-page__main-image" style={{ boxShadow: "0 20px 60px rgba(110,70,8,0.18)" }}>
              <img src="https://images.unsplash.com/photo-1719498481736-c125dfa45b03?w=700&h=520&fit=crop&auto=format" alt="Indian miniature painting" className="about-page__main-img" style={{ height: 380 }} />
            </div>
            <div className="about-page__mini-image" style={{ border: "3px solid #FFFCF4", boxShadow: "0 8px 24px rgba(110,70,8,0.2)" }}>
              <img src="https://images.unsplash.com/photo-1765443254299-eb5f69ab85a9?w=200&h=200&fit=crop&auto=format" alt="Ancient Indian statues" className="about-page__mini-img" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="about-page__stats">
          {STATS.map(s => (
            <div key={s.label} className="about-stat" style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.18)", boxShadow: "0 4px 20px rgba(110,70,8,0.07)", animation: "pulseGold 3s ease-in-out infinite" }}>
              <div className="about-stat__value" style={{ fontFamily: "Cinzel,serif", color: "#C09020" }}>{s.value}</div>
              <div className="about-stat__label" style={{ fontFamily: "Lato,sans-serif", color: "#8B6820" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="about-page__timeline-wrap">
          <div className="about-page__timeline-header">
            <p className="about-page__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>OUR JOURNEY</p>
            <h2 className="about-page__heading" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#3D2208" }}>The Shivpratap Story</h2>
            <OrnamentDivider />
          </div>

          <div className="about-timeline">
            <div className="about-timeline__line" style={{ background: "linear-gradient(to bottom,transparent,rgba(192,144,32,0.45) 10%,rgba(192,144,32,0.45) 90%,transparent)" }} />
            <div className="about-timeline__items">
              {TIMELINE.map((item, i) => {
                const isLeft = i % 2 === 0
                return (
                  <div key={item.year} className={`about-timeline__row ${isLeft ? "about-timeline__row--left" : "about-timeline__row--right"}`}>
                    <div className={`about-timeline__content ${isLeft ? "about-timeline__content--left" : "about-timeline__content--right"}`}>
                      <div className="about-timeline__card" style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.18)", boxShadow: "0 4px 20px rgba(110,70,8,0.07)" }}>
                        <div className="about-timeline__event" style={{ fontFamily: "Lora,serif", color: "#5C4010" }}>{item.event}</div>
                      </div>
                    </div>
                    <div className="about-timeline__year-circle" style={{ background: "linear-gradient(135deg,#F2D458,#B88018)", boxShadow: "0 4px 16px rgba(180,120,15,0.35),0 0 0 4px rgba(192,144,32,0.12)" }}>
                      <span style={{ fontFamily: "Cinzel,serif", fontSize: "11px", fontWeight: 700, color: "#2C1A04" }}>{item.year}</span>
                    </div>
                    <div className="about-timeline__spacer" />
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="about-page__values-header">
          <p className="about-page__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>WHAT WE STAND FOR</p>
          <h2 className="about-page__heading" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#3D2208" }}>Our Values</h2>
          <OrnamentDivider />
        </div>
        <div className="about-page__values-grid">
          {VALUES.map(v => (
            <div key={v.title} className="about-value-card" style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.15)", boxShadow: "0 4px 22px rgba(110,70,8,0.07)" }}>
              <div className="about-value-card__icon">{v.icon}</div>
              <h3 className="about-value-card__title" style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{v.title}</h3>
              <p className="about-value-card__desc" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20", lineHeight: 1.75 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
