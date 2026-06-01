import { placementStats } from '../data/siteData'

export default function Placement() {
  return (
    <section style={{ padding: '6rem 5%', background: '#0a0f1a' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #0f2027 100%)',
            border: '1px solid #1e293b',
            borderRadius: 24,
            padding: '4rem',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
          className="placement-grid"
        >
          {/* Glow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 300,
              height: 300,
              background:
                'radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />

          {/* Left — Copy */}
          <div>
            <p className="section-label">Placement Program</p>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 2.5vw, 2.5rem)',
                color: '#fff',
                marginBottom: '1.25rem',
              }}
            >
              94% of Our Students Get Placed Within 90 Days
            </h2>
            <p
              style={{
                color: '#64748b',
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              Our dedicated placement cell works around the clock — resume
              building, mock interviews, referrals to 200+ partner companies.
            </p>
            <button className="btn-primary">Start Your Journey →</button>
          </div>

          {/* Right — Stat rows */}
          <div>
            {placementStats.map((s, i) => (
              <div
                key={s.label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '1rem 0',
                  borderBottom:
                    i < placementStats.length - 1
                      ? '1px solid #1e293b'
                      : 'none',
                }}
              >
                <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                  {s.label}
                </span>
                <span
                  style={{
                    color: '#fff',
                    fontWeight: 700,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
