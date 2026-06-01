import { heroDashboardProgress } from '../data/siteData'

const miniStats = [
  { v: '50K+', l: 'Students' },
  { v: '94%', l: 'Placed' },
  { v: '200+', l: 'Companies' },
]

export default function Hero() {
  return (
    <section
      className="grid-pattern"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '8rem 5% 5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial glow — right */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          width: 500,
          height: 500,
          background:
            'radial-gradient(circle, rgba(0,255,136,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      {/* Radial glow — left */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '0%',
          width: 400,
          height: 400,
          background:
            'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* ── Left Copy ── */}
          <div>
            <div className="badge-green" style={{ marginBottom: '1.5rem' }}>
              <span className="badge-dot" />
              Now Enrolling — Batch 2025
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 800,
                color: '#fff',
                marginBottom: '1.5rem',
              }}
            >
              Build Skills.
              <br />
              Get <span style={{ color: '#00ff88' }}>Certified.</span>
              <br />
              Land Your Dream Job.
            </h1>

            <p
              style={{
                color: '#94a3b8',
                fontSize: '1.1rem',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
                maxWidth: 480,
              }}
            >
              India's fastest-growing EdTech platform for IT & software
              careers. Learn from industry veterans, build real projects, and
              get placed in top companies.
            </p>

            <div
              className="hero-buttons"
              style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: '3rem',
              }}
            >
              <button className="btn-primary">Explore Courses →</button>
              <button className="btn-ghost">Watch Demo ▶</button>
            </div>

            {/* Mini stats */}
            <div
              className="hero-mini-stats"
              style={{ display: 'flex', gap: '2rem' }}
            >
              {miniStats.map((s) => (
                <div key={s.l}>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: '1.4rem',
                      color: '#fff',
                    }}
                  >
                    {s.v}
                  </div>
                  <div style={{ color: '#64748b', fontSize: '0.8rem' }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Dashboard Card ── */}
          <HeroDashboardCard />
        </div>
      </div>
    </section>
  )
}

function HeroDashboardCard() {
  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          background: '#0f172a',
          border: '1px solid #1e293b',
          borderRadius: 20,
          padding: '2rem',
          position: 'relative',
        }}
      >
        {/* Card header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                color: '#fff',
                fontSize: '1.1rem',
              }}
            >
              Your Learning Dashboard
            </div>
            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>
              Full Stack Development
            </div>
          </div>
          <div
            style={{
              background: 'rgba(0,255,136,0.1)',
              border: '1px solid rgba(0,255,136,0.2)',
              borderRadius: 8,
              padding: '0.3rem 0.75rem',
              color: '#00ff88',
              fontSize: '0.8rem',
              fontWeight: 600,
            }}
          >
            LIVE
          </div>
        </div>

        {/* Progress bars */}
        {heroDashboardProgress.map((item) => (
          <div key={item.name} style={{ marginBottom: '1rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.35rem',
              }}
            >
              <span style={{ color: '#cbd5e1', fontSize: '0.85rem' }}>
                {item.name}
              </span>
              <span
                style={{
                  color: item.color,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                {item.pct}%
              </span>
            </div>
            <div
              style={{ background: '#1e293b', borderRadius: 100, height: 6 }}
            >
              <div
                style={{
                  width: `${item.pct}%`,
                  height: '100%',
                  background: item.color,
                  borderRadius: 100,
                  transition: 'width 1s ease',
                }}
              />
            </div>
          </div>
        ))}

        {/* Certificate badge */}
        <div
          style={{
            position: 'absolute',
            bottom: -20,
            right: -20,
            background: '#0f172a',
            border: '1px solid #1e293b',
            borderRadius: 16,
            padding: '1rem 1.25rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ fontSize: '1.5rem' }}>🏆</div>
          <div
            style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}
          >
            Certificate Earned
          </div>
          <div style={{ color: '#64748b', fontSize: '0.75rem' }}>
            Full Stack Dev
          </div>
        </div>
      </div>
    </div>
  )
}
