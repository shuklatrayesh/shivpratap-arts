import { useNavigate } from 'react-router-dom'

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer style={{ background: "linear-gradient(180deg,#180C02 0%,#0E0901 100%)", borderTop: "1px solid rgba(200,155,32,0.22)" }}>
      <div className="footer__top-border" style={{ background: "linear-gradient(90deg,transparent,rgba(192,144,32,0.55) 30%, rgba(255, 232, 80, 1) 50%,rgba(192,144,32,0.55) 70%,transparent)" }} />
      <div className="footer__body">
        <div className="footer__glow" style={{ background: "radial-gradient(ellipse 60% 100% at 50% 0%,rgba(192,144,32,0.07) 0%,transparent 100%)" }} />
        <div className="footer__inner">
          <div className="footer__grid-custom">

            {/* Column 1: Quick Links */}
            <div className="footer__col-links">
              <h4 className="footer__col-title" style={{ fontFamily: "Cinzel,serif", color: "#F0D040", letterSpacing: "0.18em", fontSize: "11px", fontWeight: 700, marginBottom: "16px" }}>QUICK LINKS</h4>
              <div className="footer__nav-list">
                {[
                  ["Home", "/"],
                  ["Products", "/products"],
                  ["About Us", "/about"],
                  ["Contact", "/contact"]
                ].map(([label, path]) => (
                  <button
                    key={label}
                    onClick={() => navigate(path)}
                    className="footer__col-link"
                    style={{
                      fontFamily: "Lato,sans-serif",
                      color: "#BA9838",
                      fontSize: "13.5px",
                      fontWeight: 500,
                      marginBottom: "10px"
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: Center Brand Emblem, Mission & Social Links */}
            <div className="footer__brand-center">
              <div className="footer__brand-icon-wrap" style={{ marginBottom: "10px" }}>
                <img
                  src="/logo-home.svg"
                  alt="Shivpratap Arts Logo"
                  style={{ height: "66px", objectFit: "contain", filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.5))" }}
                  onError={(e) => {
                    ;(e.currentTarget as HTMLImageElement).src = '/logo.svg'
                  }}
                />
              </div>
              <div className="footer__brand-title" style={{ fontFamily: "Cinzel,serif", fontSize: "15px", letterSpacing: "0.16em", color: "#E8C840", fontWeight: 700, lineHeight: 1.2 }}>
                SHIVPRATAP ARTS
              </div>
              <div className="footer__brand-sub" style={{ fontFamily: "Cinzel,serif", fontSize: "12px", letterSpacing: "0.24em", color: "#D4A838", fontWeight: 700, lineHeight: 1.2, marginTop: "3px" }}>
                & HANDICRAFTS
              </div>
              <p className="footer__brand-tagline" style={{ fontFamily: "Lato,sans-serif", color: "#B89030", lineHeight: 1.7, fontSize: "12.5px", maxWidth: "340px", margin: "10px auto 16px" }}>
                Traditional Indian art and handcrafted creations inspired by our rich heritage.
              </p>

              {/* follow us on Real Facebook, Instagram, Twitter/X, and WhatsApp Social Logos */}
              <h4 className="footer__col-title" style={{ fontFamily: "Cinzel,serif", color: "#F0D040", letterSpacing: "0.18em", fontSize: "14px", fontWeight: 700, marginTop: "0px", marginBottom: "16px" }}>Follow Us</h4>

              <div className="footer__socials" style={{ justifyContent: "center", gap: "10px" }}>
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/share/1KBjtUdP4Z/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-icon"
                  style={{ border: "1px solid rgba(192,144,32,0.35)", color: "#F0D040", textDecoration: "none" }}
                  title="Facebook"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/shivpratap_arts?igsi=dzUwdG96dW1ld25u"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-icon"
                  style={{ border: "1px solid rgba(192,144,32,0.35)", color: "#F0D040", textDecoration: "none" }}
                  title="Instagram"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-icon"
                  style={{ border: "1px solid rgba(192,144,32,0.35)", color: "#F0D040", textDecoration: "none" }}
                  title="YouTube"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-icon"
                  style={{ border: "1px solid rgba(192,144,32,0.35)", color: "#F0D040", textDecoration: "none" }}
                  title="WhatsApp"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                </a>


                <a
                  href="/admin/"
                  className="navbar__admin-link"
                  title="Admin Panel"
                  style={{ textDecoration: "none" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#eabf4aff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" /><path d="M12 14c-5 0-8 2-8 3v1h16v-1c0-1-3-3-8-3z" />
                  </svg>
                  <span style={{ fontFamily: "Lato,sans-serif", fontSize: "10px", letterSpacing: "0.08em", color: "#BA9838", fontWeight: 600 }}></span>
                </a>
              </div>
            </div>

            {/* Column 3: Explore */}
            <div className="footer__col-explore">
              <h4 className="footer__col-title" style={{ fontFamily: "Cinzel,serif", color: "#F0D040", letterSpacing: "0.18em", fontSize: "11px", fontWeight: 700, marginBottom: "16px" }}>EXPLORE</h4>
              <div className="footer__nav-list">
                {[
                  ["Our Team", "/team"],
                  ["Franchise", "/franchise"],
                  ["Blogs", "/blogs"],
                  ["Wall of Fame", "/wall"]
                ].map(([label, path]) => (
                  <button
                    key={label}
                    onClick={() => navigate(path)}
                    className="footer__col-link"
                    style={{
                      fontFamily: "Lato,sans-serif",
                      color: "#BA9838",
                      fontSize: "13.5px",
                      fontWeight: 500,
                      marginBottom: "10px"
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 4: Our Location & Interactive Map Card */}
            <div className="footer__col-location">
              <h4 className="footer__col-title" style={{ fontFamily: "Cinzel,serif", color: "#F0D040", letterSpacing: "0.18em", fontSize: "11px", fontWeight: 700, marginBottom: "4px" }}>OUR LOCATION</h4>
              <p style={{ fontFamily: "Lato,sans-serif", color: "#B89030", fontSize: "11.5px", margin: "0 0 12px" }}>Click to navigate</p>

              <a
                href="https://maps.google.com/?q=Shivpratap+Arts+and+Handicrafts"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__map-card"
                style={{
                  display: "block",
                  position: "relative",
                  width: "100%",
                  maxWidth: "220px",
                  height: "125px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: "1px solid rgba(192,144,32,0.28)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
                  background: "#e8ecef",
                  textDecoration: "none"
                }}
              >
                {/* Simulated Google Map Background */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, #f5f3e9 0%, #e5e8ea 100%)",
                  overflow: "hidden"
                }}>
                  {/* Map Roads SVG */}
                  <svg width="100%" height="100%" viewBox="0 0 200 115" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
                    <path d="M-10 20 L210 95" stroke="#ffe082" strokeWidth="12" fill="none" />
                    <path d="M-10 20 L210 95" stroke="#ffffff" strokeWidth="6" fill="none" />
                    <path d="M120 -10 L140 125" stroke="#ffffff" strokeWidth="8" fill="none" />
                    <path d="M30 125 L180 -10" stroke="#f1f3f4" strokeWidth="6" fill="none" />
                    <path d="M-10 70 L90 70" stroke="#ffffff" strokeWidth="5" fill="none" />
                  </svg>

                  {/* Red Pin */}
                  <div style={{
                    position: "absolute",
                    top: "42%",
                    left: "48%",
                    transform: "translate(-50%, -100%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                  }}>
                    <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
                      <path d="M12 0C5.37 0 0 5.37 0 12C0 19.5 12 28 12 28C12 28 24 19.5 24 12C24 5.37 18.63 0 12 0Z" fill="#EA4335" />
                      <circle cx="12" cy="11" r="4.5" fill="#B31412" />
                    </svg>
                  </div>

                  {/* Google Maps text tag */}
                  <div style={{
                    position: "absolute",
                    bottom: "4px",
                    left: "6px",
                    background: "rgba(255,255,255,0.88)",
                    padding: "2px 6px",
                    borderRadius: "3px",
                    fontSize: "9px",
                    fontWeight: 700,
                    color: "#5f6368",
                    fontFamily: "Lato, sans-serif",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.15)"
                  }}>
                    <span style={{ color: "#4285F4" }}>G</span>
                    <span style={{ color: "#EA4335" }}>o</span>
                    <span style={{ color: "#FBBC05" }}>o</span>
                    <span style={{ color: "#4285F4" }}>g</span>
                    <span style={{ color: "#34A853" }}>l</span>
                    <span style={{ color: "#EA4335" }}>e</span> Maps
                  </div>
                </div>
              </a>
            </div>

          </div>
        </div>
      </div>
      <div className="footer__bottom" style={{ borderColor: "rgba(192,144,32,0.12)" }}>
        <p className="footer__copyright" style={{ fontFamily: "Lato,sans-serif", color: "#9E7822" }}>© 2026 Shivpratap Arts. All rights reserved.</p>
      </div>
    </footer>
  )
}

