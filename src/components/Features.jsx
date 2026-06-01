import { features, featureCards } from '../data/siteData'

export default function Features() {
  return (
    <section style={{ padding: '6rem 5%', background: '#0a0f1a' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          className="features-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'center',
          }}
        >
          {/* Left — Text + Feature List */}
          <div>
            <p className="section-label">Why CodingPoint</p>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 2.5vw, 2.5rem)',
                color: '#fff',
                marginBottom: '1.5rem',
              }}
            >
              Everything You Need to Succeed
            </h2>
            <p
              style={{
                color: '#64748b',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
              }}
            >
              We don't just teach — we build careers. From your first line of
              code to your first offer letter, we're with you every step.
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              {features.map((f) => (
                <div
                  key={f.title}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <div className="feature-icon">{f.icon}</div>
                  <div>
                    <div
                      style={{
                        color: '#fff',
                        fontWeight: 600,
                        marginBottom: '0.25rem',
                      }}
                    >
                      {f.title}
                    </div>
                    <div
                      style={{
                        color: '#64748b',
                        fontSize: '0.875rem',
                        lineHeight: 1.6,
                      }}
                    >
                      {f.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Feature Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
            }}
          >
            {featureCards.map((f) => (
              <div
                key={f.label}
                style={{
                  background: '#0f172a',
                  border: '1px solid #1e293b',
                  borderRadius: 16,
                  padding: '1.25rem',
                  transition: 'border-color 0.2s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = '#334155')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = '#1e293b')
                }
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
                  {f.icon}
                </div>
                <div
                  style={{
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    marginBottom: '0.25rem',
                  }}
                >
                  {f.label}
                </div>
                <div
                  style={{
                    color: '#64748b',
                    fontSize: '0.8rem',
                    lineHeight: 1.5,
                  }}
                >
                  {f.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
