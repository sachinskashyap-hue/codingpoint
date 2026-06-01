import { corporateFeatures } from '../data/siteData'

export default function Corporate() {
  return (
    <section style={{ padding: '6rem 5%', background: '#080c14' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        {/* Header */}
        <p className="section-label">For Organizations</p>
        <h2
          style={{
            fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
            color: '#fff',
            marginBottom: '1rem',
          }}
        >
          Corporate & Team Training
        </h2>
        <p
          style={{
            color: '#64748b',
            maxWidth: 500,
            margin: '0 auto 3rem',
            lineHeight: 1.7,
          }}
        >
          Custom upskilling programs for teams of 5 to 5,000. Delivered live,
          on-demand, or as blended learning.
        </p>

        {/* Cards */}
        <div
          className="corporate-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            textAlign: 'left',
          }}
        >
          {corporateFeatures.map((f) => (
            <div
              key={f.title}
              style={{
                background: '#0f172a',
                border: '1px solid #1e293b',
                borderRadius: 16,
                padding: '2rem',
                transition: 'border-color 0.2s ease',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = '#334155')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = '#1e293b')
              }
            >
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {f.icon}
              </div>
              <h3
                style={{
                  color: '#fff',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  marginBottom: '0.75rem',
                  fontSize: '1.1rem',
                }}
              >
                {f.title}
              </h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary">Request a Demo</button>
          <button className="btn-ghost">Download Brochure</button>
        </div>
      </div>
    </section>
  )
}
