import { useState } from 'react'
import type { TeamMember } from '../types/types'

export default function TeamCard({ member }: { member: TeamMember; index?: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="team-member-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: '#FFFFFF',
        borderRadius: '18px',
        padding: '12px 12px 20px',
        border: `1px solid ${isHovered ? 'rgba(192,144,32,0.45)' : 'rgba(215,180,120,0.28)'}`,
        boxShadow: isHovered
          ? '0 18px 45px rgba(95, 55, 12, 0.16)'
          : '0 8px 28px rgba(110, 70, 8, 0.07)',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* Photo Frame with Deep Mahogany/Chocolate Border */}
      <div
        style={{
          position: 'relative',
          borderRadius: '14px',
          overflow: 'hidden',
          background: '#451F0D',
          border: '7px solid #451F0D',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '380px',
            background: 'linear-gradient(145deg, #321609 0%, #1F0D05 100%)',
            overflow: 'hidden',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: isHovered ? 'scale(1.04)' : 'scale(1)',
                transition: 'transform 0.5s ease',
              }}
            />
          ) : (
            /* Blank space placeholder for user to add image later */
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                padding: '24px',
                textAlign: 'center',
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at center, #4D2512 0%, #240E04 100%)',
              }}
            >
              <div
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(212,168,56,0.25), rgba(139,69,19,0.4))',
                  border: '2px dashed rgba(232,192,56,0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#E8C038',
                  fontFamily: 'Cinzel, serif',
                  fontSize: '28px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                }}
              >
                {member.initials}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', opacity: 0.75 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8C038" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
                <span style={{ fontFamily: 'Lato, sans-serif', color: '#D4A838', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Photo Space
                </span>
              </div>
            </div>
          )}

          {/* Bottom Dark Gradient Overlay with Name and Role */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '40px 18px 16px',
              background: 'linear-gradient(to top, rgba(20, 8, 2, 0.96) 0%, rgba(20, 8, 2, 0.72) 65%, transparent 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
          >
            <h3
              style={{
                fontFamily: 'Lora, serif',
                fontSize: '22px',
                fontWeight: 700,
                color: '#FFFFFF',
                margin: 0,
                lineHeight: 1.25,
                textShadow: '0 2px 8px rgba(0,0,0,0.6)',
              }}
            >
              {member.name}
            </h3>
            <p
              style={{
                fontFamily: 'Lato, sans-serif',
                fontSize: '14px',
                fontWeight: 600,
                color: '#E8BA45',
                letterSpacing: '0.02em',
                marginTop: '4px',
                marginBottom: 0,
                textShadow: '0 1px 4px rgba(0,0,0,0.5)',
              }}
            >
              {member.role}
            </p>
          </div>
        </div>
      </div>

      {/* Card Body - Content & Callout Box */}
      <div
        style={{
          padding: '20px 14px 10px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flexGrow: 1,
        }}
      >
        {/* Paragraphs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {member.paragraphs && member.paragraphs.length > 0 ? (
            member.paragraphs.map((p, pIdx) => (
              <p
                key={pIdx}
                style={{
                  fontFamily: 'Lato, sans-serif',
                  fontSize: '14.5px',
                  lineHeight: '1.8',
                  color: '#553C18',
                  margin: 0,
                  textAlign: 'left',
                }}
              >
                {p}
              </p>
            ))
          ) : (
            <p
              style={{
                fontFamily: 'Lato, sans-serif',
                fontSize: '14.5px',
                lineHeight: '1.8',
                color: '#553C18',
                margin: 0,
              }}
            >
              {member.desc}
            </p>
          )}
        </div>

        {/* Highlight / Vision Callout Box */}
        {(member.highlightText || member.highlightTitle) && (
          <div
            style={{
              marginTop: '22px',
              padding: '14px 16px',
              background: '#FFF9EE',
              borderLeft: '4px solid #C88E18',
              borderRadius: '0 8px 8px 0',
              boxShadow: '0 2px 10px rgba(180,120,20,0.06)',
            }}
          >
            <p
              style={{
                fontFamily: 'Lora, serif',
                fontSize: '13.5px',
                lineHeight: '1.65',
                color: '#6E3C0C',
                margin: 0,
              }}
            >
              {member.highlightTitle && (
                <strong
                  style={{
                    color: '#8B4810',
                    fontStyle: 'italic',
                    fontWeight: 700,
                    marginRight: '6px',
                  }}
                >
                  {member.highlightTitle}:
                </strong>
              )}
              <span style={{ fontStyle: 'italic', color: '#6E3C0C' }}>
                {member.highlightText}
              </span>
            </p>
            {member.subHighlight && (
              <p
                style={{
                  fontFamily: 'Lora, serif',
                  fontSize: '12.5px',
                  fontStyle: 'italic',
                  color: '#8A5820',
                  margin: '8px 0 0 0',
                  lineHeight: '1.5',
                }}
              >
                {member.subHighlight}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

