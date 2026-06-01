import { testimonials } from '../data/siteData'

function TestimonialCard({ t }) {
  return (
    <div
      style={{
        background: '#0f172a',
        border: '1px solid #1e293b',
        borderRadius: 20,
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
      }}
    >
      {/* Quote mark */}
      <div
        style={{
          color: '#00ff88',
          fontSize: '2rem',
          lineHeight: 1,
          marginBottom: '1rem',
          fontFamily: 'Georgia, serif',
        }}
      >
        "
      </div>

      {/* Quote text */}
      <p
        style={{
          color: '#cbd5e1',
          lineHeight: 1.7,
          fontSize: '0.95rem',
          marginBottom: '1.5rem',
          flexGrow: 1,
        }}
      >
        {t.quote}
      </p>

      {/* Stars */}
      <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.25rem' }}>
        {Array.from({ length: t.stars }).map((_, j) => (
          <span key={j} style={{ color: '#f59e0b', fontSize: '0.9rem' }}>
            ★
          </span>
        ))}
      </div>

      {/* Author */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #00ff88, #0ea5e9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '0.85rem',
            color: '#080c14',
            flexShrink: 0,
          }}
        >
          {t.avatar}
        </div>
        <div>
          <div
            style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}
          >
            {t.name}
          </div>
          <div style={{ color: '#64748b', fontSize: '0.8rem' }}>{t.role}</div>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section style={{ padding: '6rem 5%', background: '#080c14' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label">Testimonials</p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#fff' }}>
            Students Who Made It
          </h2>
        </div>

        {/* Testimonials grid */}
        <div
          className="testimonials-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
          }}
        >
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
