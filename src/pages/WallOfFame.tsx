import PageHeader from '../components/PageHeader'
import AchievementCard from '../components/AchievementCard'
import { TESTIMONIALS } from '../data/achievements'

export default function WallOfFame() {
  return (
    <div style={{ background: "linear-gradient(180deg,#FDF3DC 0%,#F5E9C8 100%)", minHeight: "72vh" }}>
      <PageHeader eyebrow="CUSTOMER STORIES" title="Wall of Fame" subtitle="Proud owners carrying India's heritage in their homes." />

      {/* Photo mosaic */}
      <div className="wall-mosaic">
        <div className="wall-mosaic__grid">
          <div className="wall-mosaic__cell wall-mosaic__cell--a">
            <img src="https://images.unsplash.com/photo-1765443254299-eb5f69ab85a9?w=600&h=680&fit=crop&auto=format" alt="Customer heritage art collection" className="wall-mosaic__img" />
          </div>
          <div className="wall-mosaic__cell wall-mosaic__cell--b">
            <img src="https://images.unsplash.com/photo-1765443254037-11cf280461a4?w=400&h=340&fit=crop&auto=format" alt="Ornate statues on display" className="wall-mosaic__img" />
          </div>
          <div className="wall-mosaic__cell wall-mosaic__cell--c">
            <img src="https://images.unsplash.com/photo-1765443254066-ead359644d05?w=400&h=340&fit=crop&auto=format" alt="Wooden deity carvings" className="wall-mosaic__img" />
          </div>
          <div className="wall-mosaic__cell wall-mosaic__cell--d">
            <img src="https://images.unsplash.com/photo-1765443254225-70d4a805a134?w=700&h=340&fit=crop&auto=format" alt="Tribal masks and traditional art" className="wall-mosaic__img" />
          </div>
        </div>
        <p className="wall-mosaic__caption" style={{ fontFamily: "Lato,sans-serif", color: "#9A7820" }}>
          A glimpse of our handcrafted collections in customers' homes
        </p>
      </div>

      {/* Stats banner */}
      <div className="wall-stats-wrap">
        <div className="wall-stats" style={{ background: "linear-gradient(135deg,#261303,#5A3A0C,#3D2308)", boxShadow: "0 8px 32px rgba(30,12,2,0.25)" }}>
          <div className="wall-stats__grid">
            {[["1200+","Happy Customers"],["4.9 ★","Average Rating"],["98%","Would Recommend"]].map(([v,l]) => (
              <div key={l} className="wall-stat">
                <div className="wall-stat__value" style={{ fontFamily: "Cinzel,serif", color: "#E8C040" }}>{v}</div>
                <div className="wall-stat__label" style={{ fontFamily: "Lato,sans-serif", color: "rgba(220,185,100,0.6)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="wall-testimonials">
        <div className="wall-testimonials__grid">
          {TESTIMONIALS.map(t => <AchievementCard key={t.name} testimonial={t} />)}
        </div>
      </div>
    </div>
  )
}
