import TeamCard from '../components/TeamCard'
import { TEAM } from '../data/team'

export default function OurTeam() {
  return (
    <div
      className="our-team-page"
      style={{
        background: 'linear-gradient(180deg, #FDF3DC 0%, #F5E9C8 100%)',
        minHeight: '75vh',
        padding: '56px 20px 84px',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header Section matching reference image */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <h1
            style={{
              fontFamily: 'Lora, serif',
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 600,
              color: '#8A4518',
              letterSpacing: '0.01em',
              margin: '0 0 16px',
            }}
          >
            Brains Behind Shivpratap Arts
          </h1>

          <p
            style={{
              fontFamily: 'Lora, serif',
              fontSize: 'clamp(15px, 2vw, 17.5px)',
              fontStyle: 'italic',
              color: '#B06D28',
              maxWidth: '780px',
              margin: '0 auto 26px',
              lineHeight: 1.6,
            }}
          >
            “Shivpratap Arts carries forward the sacred traditions of master craftsmen through every handcrafted masterpiece.”
          </p>

          {/* Centered Brand Logo Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              background: '#FFFFFF',
              border: '2px solid rgba(138, 69, 24, 0.4)',
              boxShadow: '0 4px 18px rgba(110, 70, 8, 0.12)',
              padding: '6px',
            }}
          >
            <img
              src="/logo-home.svg"
              alt="Shivpratap Arts Logo"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
              onError={(e) => {
                ;(e.currentTarget as HTMLImageElement).src = '/logo.svg'
              }}
            />
          </div>
        </div>

        {/* 3 Members Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            alignItems: 'stretch',
          }}
        >
          {TEAM.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}


