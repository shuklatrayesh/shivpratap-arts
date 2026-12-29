import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import GoldBtn from '../components/GoldBtn'

export default function Contact() {
  const [hovs, setHovs] = useState<Record<string, boolean>>({})
  const [formSent, setFormSent] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })

  const setHov = (key: string, val: boolean) => {
    setHovs(prev => ({ ...prev, [key]: val }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email) return
    setFormSent(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setFormSent(false)
    }, 4000)
  }

  const contactCards = [
    {
      id: 'phone',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.58 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.5 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.38a16 16 0 0 0 5.72 5.72l1.28-1.28a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.03z" />
        </svg>
      ),
      title: 'Phone',
      desc: 'Speak with our team directly regarding custom sculptures, catalogue requests, and bulk orders.',
      detail: '+91 70250 99868',
      cta: 'CONTACT US',
      action: () => { window.location.href = 'tel:+917025099868' }
    },
    {
      id: 'whatsapp',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      ),
      title: 'WhatsApp',
      desc: 'Chat directly on WhatsApp for real-time artifact photos, custom dimensions, and immediate support.',
      detail: '+91 70250 99868',
      cta: 'CHAT WITH US',
      action: () => { window.open('https://wa.me/917025099868', '_blank') }
    },
    {
      id: 'visitus',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: 'Visit Us',
      desc: 'Experience our handcrafted collection in person at our atelier showroom in Maharashtra.',
      detail: 'Pune, Maharashtra, India',
      cta: 'VISIT US',
      action: () => { window.open('https://maps.google.com/?q=Pune,+Maharashtra,+India', '_blank') }
    }
  ]

  return (
    <div style={{ background: 'linear-gradient(180deg, #FDF3DC 0%, #F5E9C8 100%)', minHeight: '75vh', paddingBottom: '90px' }}>
      <PageHeader eyebrow="GET IN TOUCH" title="Contact Us" subtitle="Have a question about a sculpture or bespoke order? We're here to assist you." />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* 1. Send an Enquiry Card Moved to the Top */}
        <div
          style={{
            background: '#FFFCF4',
            border: '1px solid rgba(192, 144, 32, 0.28)',
            borderRadius: '20px',
            boxShadow: '0 12px 40px rgba(110, 70, 8, 0.1)',
            padding: 'clamp(24px, 4vw, 44px)',
            marginBottom: '48px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle top golden accent line */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #CA8B18, #F2D458, #CA8B18)' }} />

          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h2 style={{ fontFamily: 'Lora, serif', fontSize: 'clamp(24px, 3vw, 32px)', color: '#2C1F08', margin: '0 0 8px', fontWeight: 700 }}>
              Send an Enquiry
            </h2>
            <p style={{ fontFamily: 'Lato, sans-serif', color: '#7A5C20', fontSize: '15px', margin: 0 }}>
              Fill in your details below and our artisanal heritage team will respond within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
              <div>
                <label style={{ display: 'block', fontFamily: 'Lato, sans-serif', fontSize: '13px', fontWeight: 700, color: '#6A4A12', marginBottom: '6px' }}>
                  YOUR NAME *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Patil"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '8px',
                    background: '#FDF8EE',
                    border: '1px solid rgba(192,144,32,0.28)',
                    fontFamily: 'Lato, sans-serif',
                    fontSize: '14.5px',
                    color: '#3D2808',
                    outline: 'none',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = '#C09020'
                    e.target.style.boxShadow = '0 0 0 3px rgba(192,144,32,0.18)'
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = 'rgba(192,144,32,0.28)'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'Lato, sans-serif', fontSize: '13px', fontWeight: 700, color: '#6A4A12', marginBottom: '6px' }}>
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. rajesh@example.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '8px',
                    background: '#FDF8EE',
                    border: '1px solid rgba(192,144,32,0.28)',
                    fontFamily: 'Lato, sans-serif',
                    fontSize: '14.5px',
                    color: '#3D2808',
                    outline: 'none',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = '#C09020'
                    e.target.style.boxShadow = '0 0 0 3px rgba(192,144,32,0.18)'
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = 'rgba(192,144,32,0.28)'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontFamily: 'Lato, sans-serif', fontSize: '13px', fontWeight: 700, color: '#6A4A12', marginBottom: '6px' }}>
                SUBJECT / PRODUCT OF INTEREST
              </label>
              <input
                type="text"
                placeholder="e.g. Custom Shivaji Maharaj Murti inquiry"
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '8px',
                  background: '#FDF8EE',
                  border: '1px solid rgba(192,144,32,0.28)',
                  fontFamily: 'Lato, sans-serif',
                  fontSize: '14.5px',
                  color: '#3D2808',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={e => {
                  e.target.style.borderColor = '#C09020'
                  e.target.style.boxShadow = '0 0 0 3px rgba(192,144,32,0.18)'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'rgba(192,144,32,0.28)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontFamily: 'Lato, sans-serif', fontSize: '13px', fontWeight: 700, color: '#6A4A12', marginBottom: '6px' }}>
                YOUR MESSAGE
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about the size, finish, customisation, or timeline you require..."
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '8px',
                  background: '#FDF8EE',
                  border: '1px solid rgba(192,144,32,0.28)',
                  fontFamily: 'Lato, sans-serif',
                  fontSize: '14.5px',
                  color: '#3D2808',
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={e => {
                  e.target.style.borderColor = '#C09020'
                  e.target.style.boxShadow = '0 0 0 3px rgba(192,144,32,0.18)'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'rgba(192,144,32,0.28)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px', marginTop: '6px' }}>
              <GoldBtn type="submit">SEND MESSAGE</GoldBtn>
              {formSent && (
                <span style={{ fontFamily: 'Lato, sans-serif', color: '#2E7D32', fontWeight: 700, fontSize: '14px' }}>
                  ✓ Thank you! Your enquiry has been received.
                </span>
              )}
            </div>
          </form>
        </div>

        {/* 2. Three Cards Aligned Below: Phone, then WhatsApp, then Visit Us */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '28px',
          }}
        >
          {contactCards.map(card => {
            const isHov = !!hovs[card.id]
            return (
              <div
                key={card.id}
                onMouseEnter={() => setHov(card.id, true)}
                onMouseLeave={() => setHov(card.id, false)}
                style={{
                  background: '#FFFCF4',
                  borderRadius: '18px',
                  border: `1px solid ${isHov ? 'rgba(192,144,32,0.5)' : 'rgba(215,180,120,0.28)'}`,
                  boxShadow: isHov
                    ? '0 22px 55px rgba(95, 55, 12, 0.18), 0 0 0 1px rgba(192,144,32,0.25)'
                    : '0 6px 24px rgba(110, 70, 8, 0.07)',
                  transform: isHov ? 'translateY(-8px)' : 'translateY(0)',
                  transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                  padding: '32px 24px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                {/* Glowing Icon Circle */}
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: isHov
                      ? 'linear-gradient(135deg,#F2D458,#B88018)'
                      : 'linear-gradient(135deg,#F7ECC8,#DFC570)',
                    color: isHov ? '#2A1404' : '#6A4508',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isHov ? '0 8px 24px rgba(180,120,15,0.4)' : '0 4px 14px rgba(110,70,8,0.1)',
                    transform: isHov ? 'scale(1.1) rotate(4deg)' : 'scale(1)',
                    transition: 'all 0.35s ease',
                    marginBottom: '20px',
                  }}
                >
                  {card.icon}
                </div>

                <h3
                  style={{
                    fontFamily: 'Lora, serif',
                    fontSize: '22px',
                    fontWeight: 700,
                    color: '#2C1F08',
                    margin: '0 0 10px',
                  }}
                >
                  {card.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'Lato, sans-serif',
                    fontSize: '14.5px',
                    color: '#7A5C20',
                    lineHeight: 1.7,
                    margin: '0 0 16px',
                    flexGrow: 1,
                  }}
                >
                  {card.desc}
                </p>

                {card.detail && (
                  <p
                    style={{
                      fontFamily: 'Lora, serif',
                      fontSize: '15.5px',
                      fontWeight: 600,
                      color: '#8B4810',
                      margin: '0 0 20px',
                    }}
                  >
                    {card.detail}
                  </p>
                )}

                {/* Styled Action Button */}
                <button
                  onClick={card.action}
                  style={{
                    width: '100%',
                    padding: '13px 20px',
                    fontFamily: 'Lato, sans-serif',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    background: isHov
                      ? 'linear-gradient(135deg,#D99A1E,#B0740E)'
                      : 'linear-gradient(135deg,#CA8B18,#9E6A0C)',
                    color: '#FFFFFF',
                    boxShadow: isHov
                      ? '0 6px 20px rgba(158,100,10,0.45)'
                      : '0 3px 12px rgba(158,100,10,0.25)',
                    transform: isHov ? 'scale(1.02)' : 'scale(1)',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {card.cta}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

