import PageHeader from '../components/PageHeader'
import OrnamentDivider from '../components/OrnamentDivider'
import GoldBtn from '../components/GoldBtn'

const BENEFITS = [
  { icon: "◈", title: "Established Brand",   desc: "Partner under the trusted Shivpratap Arts name with years of goodwill and a loyal customer base." },
  { icon: "◉", title: "Full Training",        desc: "Complete onboarding with product knowledge, sales techniques, and artisan introductions." },
  { icon: "◎", title: "Marketing Support",    desc: "Receive branded materials, digital assets, and ongoing campaign support from our head office." },
  { icon: "◇", title: "Exclusive Territory",  desc: "Operate with protected territorial rights, ensuring no competing franchise in your region." },
  { icon: "◆", title: "Curated Inventory",    desc: "Access to our full range of 200+ handcrafted pieces at preferential wholesale pricing." },
  { icon: "◐", title: "Low Investment",       desc: "Start your franchise from as low as ₹3,00,000 with flexible models for showrooms and home studios." },
]
const STEPS = ["Submit enquiry form", "Initial call with our team", "Visit our Pune workshop", "Agreement & training", "Launch your franchise"]

export default function Franchise() {
  return (
    <div style={{ background: "linear-gradient(180deg,#FDF3DC 0%,#F5E9C8 100%)", minHeight: "72vh" }}>
      <PageHeader eyebrow="GROW WITH US" title="Franchise" subtitle="Build a meaningful business rooted in India's artistic heritage." />
      <div className="franchise-page__inner">

        <div className="franchise-hero" style={{ background: "linear-gradient(135deg,#261303 0%,#5A3A0C 50%,#3D2308 100%)" }}>
          <div className="franchise-hero__glow" style={{ background: "radial-gradient(ellipse 70% 80% at 60% 50%,rgba(192,144,32,0.12) 0%,transparent 70%)" }} />
          <div className="franchise-hero__content">
            <div>
              <p className="franchise-hero__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#C09020" }}>AN OPPORTUNITY LIKE NO OTHER</p>
              <h2 className="franchise-hero__title" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#FDF8EE" }}>
                Bring Heritage Art<br /><span style={{ color: "#E8C040" }}>to Your City</span>
              </h2>
              <p className="franchise-hero__desc" style={{ fontFamily: "Lato,sans-serif", color: "rgba(230,198,130,0.7)", lineHeight: 1.85 }}>
                Join India's fastest growing traditional art franchise network. We provide everything you need — product, brand, training, and ongoing support.
              </p>
            </div>
            <div className="franchise-hero__stats">
              {[["₹3L+","Minimum investment"],["200+","Products available"],["15+","Active partners"],["48hrs","Onboarding support"]].map(([v,l]) => (
                <div key={l} className="franchise-stat" style={{ background: "rgba(255,245,210,0.06)", border: "1px solid rgba(192,144,32,0.18)" }}>
                  <div className="franchise-stat__value" style={{ fontFamily: "Cinzel,serif", color: "#E8C040" }}>{v}</div>
                  <div className="franchise-stat__label" style={{ fontFamily: "Lato,sans-serif", color: "rgba(220,185,100,0.6)" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="franchise-section-header">
          <p className="franchise-section-eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>WHAT YOU GET</p>
          <h2 className="franchise-section-title" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#3D2208" }}>Franchise Benefits</h2>
          <OrnamentDivider />
        </div>
        <div className="franchise-benefits">
          {BENEFITS.map(b => (
            <div key={b.title} className="franchise-benefit" style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.15)", boxShadow: "0 4px 22px rgba(110,70,8,0.07)" }}>
              <div className="franchise-benefit__icon" style={{ color: "#C09020" }}>{b.icon}</div>
              <h4 className="franchise-benefit__title" style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{b.title}</h4>
              <p className="franchise-benefit__desc" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20", lineHeight: 1.75 }}>{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="franchise-how-header">
          <h2 className="franchise-how-title" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#3D2208" }}>How It Works</h2>
          <OrnamentDivider />
        </div>
        <div className="franchise-steps">
          {STEPS.map((step, i) => (
            <div key={step} className="franchise-step" style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.18)", boxShadow: "0 3px 14px rgba(110,70,8,0.06)" }}>
              <div className="franchise-step__num" style={{ background: "linear-gradient(135deg,#F2D458,#B88018)", color: "#2C1A04", fontFamily: "Cinzel,serif" }}>{i+1}</div>
              <p className="franchise-step__text" style={{ fontFamily: "Lato,sans-serif", color: "#5C4010" }}>{step}</p>
            </div>
          ))}
        </div>
        <div className="franchise-cta">
          <GoldBtn>APPLY FOR FRANCHISE</GoldBtn>
        </div>
      </div>
    </div>
  )
}
