import { useParams, useNavigate } from 'react-router-dom'
import { TEAM } from '../data/team'

export default function TeamMemberDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const idx = id !== undefined ? parseInt(id, 10) : NaN
  const member = !isNaN(idx) ? TEAM[idx] : undefined

  if (!member) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg,#FDF3DC 0%,#F5E9C8 100%)' }}>
        <div style={{ textAlign: 'center', padding: '40px 24px' }}>
          <p style={{ fontFamily: 'Lora,serif', color: '#7A5C20', fontSize: '18px', marginBottom: 20 }}>Team member not found.</p>
          <button className="gold-btn" onClick={() => navigate('/team')} style={{ background: 'linear-gradient(135deg,#CA8B18,#9E6A0C)', color: 'white' }}>
            Back to Our Team
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="team-detail-page" style={{ background: 'linear-gradient(180deg,#FDF3DC 0%,#F5E9C8 100%)', minHeight: '80vh' }}>
      {/* Back navigation */}
      <div className="team-detail-nav">
        <button className="team-detail-back" onClick={() => navigate('/team')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Our Team
        </button>
      </div>

      <div className="team-detail-inner">
        {/* Hero card */}
        <div className="team-detail-hero">
          <div
            className="team-detail-avatar"
            style={{ background: `linear-gradient(135deg,${member.color}ee,${member.color}88)`, boxShadow: `0 12px 40px ${member.color}55` }}
          >
            {member.initials}
          </div>
          <div className="team-detail-hero-info">
            <p className="team-detail-eyebrow">TEAM MEMBER</p>
            <h1 className="team-detail-name" style={{ fontFamily: 'Lora,serif', color: '#2C1F08' }}>{member.name}</h1>
            <p className="team-detail-role" style={{ color: '#9A7018' }}>{member.role.toUpperCase()}</p>
            <div className="team-detail-meta">
              {member.since && (
                <div className="team-detail-meta-item">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9A7018" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>Joined <strong>{member.since}</strong></span>
                </div>
              )}
              {member.experience && (
                <div className="team-detail-meta-item">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9A7018" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span><strong>{member.experience}</strong> of experience</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="team-detail-body">
          {/* Full Bio */}
          {member.fullBio && (
            <div className="team-detail-card">
              <h2 className="team-detail-section-title" style={{ fontFamily: 'Cinzel,serif', color: '#2C1F08' }}>
                <span className="team-detail-section-icon" style={{ background: `${member.color}22`, color: member.color }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                About
              </h2>
              <p style={{ fontFamily: 'Lora,serif', color: '#5A3A0A', lineHeight: 1.85, fontSize: '15.5px' }}>{member.fullBio}</p>
            </div>
          )}

          <div className="team-detail-two-col">
            {/* Expertise */}
            {member.expertise && member.expertise.length > 0 && (
              <div className="team-detail-card">
                <h2 className="team-detail-section-title" style={{ fontFamily: 'Cinzel,serif', color: '#2C1F08' }}>
                  <span className="team-detail-section-icon" style={{ background: `${member.color}22`, color: member.color }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </span>
                  Areas of Expertise
                </h2>
                <div className="team-detail-tags">
                  {member.expertise.map(tag => (
                    <span
                      key={tag}
                      className="team-detail-tag"
                      style={{ background: `${member.color}18`, color: member.color, border: `1px solid ${member.color}44` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Achievements */}
            {member.achievements && member.achievements.length > 0 && (
              <div className="team-detail-card">
                <h2 className="team-detail-section-title" style={{ fontFamily: 'Cinzel,serif', color: '#2C1F08' }}>
                  <span className="team-detail-section-icon" style={{ background: `${member.color}22`, color: member.color }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="6" />
                      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                    </svg>
                  </span>
                  Key Achievements
                </h2>
                <ul className="team-detail-achievements">
                  {member.achievements.map((ach, i) => (
                    <li key={i} className="team-detail-achievement-item">
                      <span className="team-detail-achievement-dot" style={{ background: member.color }} />
                      <span style={{ fontFamily: 'Lato,sans-serif', color: '#5A3A0A', lineHeight: 1.5 }}>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Other team members */}
        <div className="team-detail-others-section">
          <h3 style={{ fontFamily: 'Cinzel,serif', color: '#2C1F08', fontSize: '14px', letterSpacing: '0.2em', marginBottom: 20, textAlign: 'center' }}>
            MEET THE REST OF THE TEAM
          </h3>
          <div className="team-detail-others-grid">
            {TEAM.map((m, i) => {
              if (i === idx) return null
              return (
                <button
                  key={m.name}
                  className="team-detail-other-card"
                  onClick={() => { navigate(`/team/${i}`); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                >
                  <div
                    className="team-detail-other-avatar"
                    style={{ background: `linear-gradient(135deg,${m.color}ee,${m.color}88)` }}
                  >
                    {m.initials}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Lora,serif', fontWeight: 600, color: '#2C1F08', fontSize: '14px' }}>{m.name}</div>
                    <div style={{ fontFamily: 'Lato,sans-serif', color: '#9A7018', fontSize: '11px', letterSpacing: '0.05em' }}>{m.role.toUpperCase()}</div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
