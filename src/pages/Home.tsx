import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GoldBtnLight } from '../components/GoldBtn'
import OrnamentDivider from '../components/OrnamentDivider'
import Marquee from '../components/Marquee'
import ScrollChevron from '../components/ScrollChevron'
import ProcessSection from '../components/ProcessSection'
import ProductCard from '../components/ProductCard'
import { PRODUCTS } from '../data/products'

const COLLECTIONS = [
  { num: "01", title: "Shivaji Maharaj", desc: "Royal heritage collection", img: "https://images.unsplash.com/photo-1765443254299-eb5f69ab85a9?w=700&h=440&fit=crop&auto=format" },
  { num: "02", title: "Traditional Murtis", desc: "Handcrafted Indian art",   img: "https://images.unsplash.com/photo-1765443254037-11cf280461a4?w=700&h=440&fit=crop&auto=format" },
  { num: "03", title: "Heritage Art",      desc: "Inspired by tradition",     img: "https://images.unsplash.com/photo-1765443254066-ead359644d05?w=700&h=440&fit=crop&auto=format" },
]

export default function Home() {
  const navigate = useNavigate()
  const [collHov, setCollHov] = useState([false,false,false])
  const setC = (i: number, v: boolean) => setCollHov(p => { const n=[...p]; n[i]=v; return n })

  return (
    <div style={{ animation: "fadeUp 0.38s ease both" }}>
      {/* ── Hero ── */}
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1714250177079-a6b51195b331?w=1800&h=900&fit=crop&auto=format"
          alt="Traditional Indian historical painting depicting royal heritage"
          className="hero__bg"
        />
        <div className="hero__overlay" style={{ background: "linear-gradient(108deg,rgba(14,7,1,0.95) 0%,rgba(50,26,4,0.80) 42%,rgba(78,42,7,0.45) 65%,transparent 100%)" }} />
        <div className="hero__fade-bottom" style={{ height: 140, background: "linear-gradient(to top,#FDF3DC,transparent)" }} />

        <div className="hero__content">
          <div className="hero__eyebrow">
            <div className="hero__eyebrow-line" style={{ background: "linear-gradient(to right,#C09020,transparent)" }} />
            <span className="hero__eyebrow-text" style={{ fontFamily: "Cinzel,serif", color: "#D4A838", fontWeight: 600 }}>SHIVPRATAP ARTS</span>
          </div>
          <h1 className="hero__title" style={{ fontFamily: "Cinzel,serif", fontSize: "clamp(38px,6.2vw,74px)", fontWeight: 700, color: "#FDF8EE", textShadow: "0 2px 24px rgba(0,0,0,0.25)" }}>
            Timeless<br />
            <span style={{ color: "#E8C040", textShadow: "0 0 40px rgba(232,192,64,0.28)" }}>Indian Art</span>
          </h1>
          <p className="hero__subtitle" style={{ fontFamily: "Lato,sans-serif", fontSize: "clamp(14px,1.8vw,17px)", color: "rgba(240,215,165,0.82)", lineHeight: 1.85, fontWeight: 300 }}>
            Discover traditional handcrafted art inspired by India's rich heritage and the legacy of the Maratha dynasty.
          </p>
          <div className="hero__cta-row">
            <GoldBtnLight onClick={() => navigate("/products")}>EXPLORE COLLECTION</GoldBtnLight>
            <button
              onClick={() => navigate("/about")}
              className="hero__story-btn"
              style={{ fontFamily: "Lato,sans-serif", color: "rgba(232,200,80,0.85)", background: "transparent", border: "1.5px solid rgba(200,160,40,0.4)" }}
            >
              OUR STORY
            </button>
          </div>
        </div>

        <div className="hero__side-ornament">
          <div className="hero__side-line" style={{ background: "linear-gradient(to bottom,transparent,#C09020)" }} />
          <div className="hero__side-dot" style={{ background: "#C09020" }} />
          <div className="hero__side-line" style={{ background: "linear-gradient(to top,transparent,#C09020)" }} />
        </div>

        <ScrollChevron />
      </section>

      {/* ── Marquee ── */}
      <Marquee />

      {/* ── Trust pillars ── */}
      <div className="trust-pillars" style={{ background: "#FDF3DC" }}>
        <div className="trust-pillars__inner">
          {[
            { icon: "◈", label: "100% Handcrafted",    sub: "No machine shortcuts" },
            { icon: "◎", label: "Heritage Verified",    sub: "Historically accurate" },
            { icon: "◆", label: "Pure Materials",       sub: "Brass, stone & wood" },
            { icon: "◉", label: "5-Star Rated",         sub: "1200+ happy customers" },
          ].map(p => (
            <div key={p.label} className="trust-pillar" style={{ background: "#FFFCF4", border: "1px solid rgba(192,144,32,0.14)", boxShadow: "0 2px 12px rgba(110,70,8,0.06)" }}>
              <div className="trust-pillar__icon" style={{ color: "#C09020" }}>{p.icon}</div>
              <div>
                <div className="trust-pillar__label" style={{ fontFamily: "Lora,serif", color: "#2C1F08" }}>{p.label}</div>
                <div className="trust-pillar__sub" style={{ fontFamily: "Lato,sans-serif", color: "#9A7820" }}>{p.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Our Collection ── */}
      <section className="collections" style={{ background: "linear-gradient(158deg,#FDF3DC 0%,#F2E2A4 50%,#E8CE80 100%)" }}>
        <div className="collections__inner">
          <div className="collections__header">
            <p className="collections__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#8B6410" }}>BROWSE OUR RANGE</p>
            <h2 className="collections__title" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#5C3A08", letterSpacing: "-0.01em" }}>Our Collection</h2>
          </div>
          <OrnamentDivider />
          <div className="collections__grid">
            {COLLECTIONS.map((col, i) => (
              <div
                key={col.num}
                className="collection-card"
                onMouseEnter={() => setC(i,true)}
                onMouseLeave={() => setC(i,false)}
                onClick={() => navigate("/products")}
                style={{
                  background: "#FFFCF4",
                  border: `1px solid ${collHov[i] ? "rgba(192,144,32,0.34)" : "rgba(200,160,40,0.1)"}`,
                  boxShadow: collHov[i] ? "0 18px 50px rgba(110,70,8,0.16),0 5px 16px rgba(110,70,8,0.09)" : "0 4px 22px rgba(110,70,8,0.07)",
                  transform: collHov[i] ? "translateY(-6px)" : "translateY(0)",
                  transition: "all 0.32s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <div className="collection-card__image-wrap">
                  <img
                    src={col.img}
                    alt={col.title}
                    className="collection-card__image"
                    style={{ transform: collHov[i] ? "scale(1.08)" : "scale(1)", transition: "transform 0.55s cubic-bezier(0.22,1,0.36,1)" }}
                  />
                  <div className="collection-card__overlay" style={{ background: "linear-gradient(to top,rgba(30,14,2,0.5) 0%,transparent 60%)" }} />
                  <div className="collection-card__num" style={{ fontFamily: "Cinzel,serif", color: "#E8C040", background: "rgba(18,9,1,0.65)", border: "1px solid rgba(192,144,32,0.28)" }}>{col.num}</div>
                </div>
                <div className="collection-card__body">
                  <h3 className="collection-card__title" style={{ fontFamily: "Lora,serif", color: "#3D2208" }}>{col.title}</h3>
                  <p className="collection-card__desc" style={{ fontFamily: "Lato,sans-serif", color: "#7A5C20" }}>{col.desc}</p>
                  <div className="collection-card__cta" style={{ fontFamily: "Lato,sans-serif", color: collHov[i] ? "#8B6010" : "#B8922E", transition: "color 0.2s" }}>
                    Explore
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                      style={{ transform: collHov[i] ? "translateX(4px)" : "translateX(0)", transition: "transform 0.22s ease" }}>
                      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="featured-products" style={{ background: "linear-gradient(158deg,#E8CE80 0%,#D4A843 40%,#BE8C1C 100%)" }}>
        <div className="featured-products__inner">
          <div className="featured-products__header">
            <p className="featured-products__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "rgba(50,25,3,0.55)" }}>HANDPICKED FOR YOU</p>
            <h2 className="featured-products__title" style={{ fontFamily: "Lora,serif", fontWeight: 700, color: "#2C1A04", letterSpacing: "-0.01em" }}>Featured Products</h2>
          </div>
          <OrnamentDivider />
          <div className="featured-products__grid">
            {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="featured-products__cta">
            <button
              onClick={() => navigate("/products")}
              className="gold-btn gold-btn--outline"
              style={{ fontFamily: "Lato,sans-serif", background: "transparent", color: "#3D2808", border: "1.5px solid rgba(44,26,4,0.45)" }}
            >VIEW ALL PRODUCTS</button>
          </div>
        </div>
      </section>

      {/* ── Artisan Process ── */}
      <ProcessSection />

      {/* ── Heritage Banner ── */}
      <section className="heritage-banner" style={{ background: "linear-gradient(138deg,#261303 0%,#5A3A0C 32%,#3D2308 62%,#180D02 100%)" }}>
        <div className="heritage-banner__glow" style={{ background: "radial-gradient(ellipse 75% 65% at 50% 50%,rgba(192,144,32,0.10) 0%,transparent 75%)" }} />
        <div className="heritage-banner__border-top" style={{ background: "linear-gradient(90deg,transparent,rgba(192,144,32,0.45),transparent)" }} />
        <div className="heritage-banner__border-bottom" style={{ background: "linear-gradient(90deg,transparent,rgba(192,144,32,0.45),transparent)" }} />
        <div className="heritage-banner__content">
          <p className="heritage-banner__eyebrow" style={{ fontFamily: "Cinzel,serif", color: "#C09020" }}>OUR MISSION</p>
          <h2 className="heritage-banner__title" style={{ fontFamily: "Cinzel,serif", fontSize: "clamp(28px,4.8vw,52px)", fontWeight: 700, color: "#FDF8EE", textShadow: "0 2px 24px rgba(0,0,0,0.3)" }}>
            Preserving India's<br /><span style={{ color: "#E8C040" }}>Artistic Heritage</span>
          </h2>
          <OrnamentDivider dark />
          <p className="heritage-banner__desc" style={{ fontFamily: "Lato,sans-serif", fontSize: "clamp(14px,1.8vw,16.5px)", color: "rgba(230,198,130,0.65)", lineHeight: 1.85, fontWeight: 300 }}>
            We champion traditional craftsmanship and timeless Indian culture through every piece we create and every story we tell.
          </p>
          <GoldBtnLight onClick={() => navigate("/about")}>DISCOVER OUR STORY</GoldBtnLight>
        </div>
      </section>
    </div>
  )
}
