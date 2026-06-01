export default function CTA() {
  return (
    <section
      style={{
        padding: '8rem 5%',
        background: '#080c14',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 300,
          background:
            'radial-gradient(ellipse, rgba(0,255,136,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative' }}>
        <h2
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            color: '#fff',
            letterSpacing: '-2px',
            marginBottom: '1.25rem',
          }}
        >
          Ready to Build Your Tech Career?
        </h2>
        <p
          style={{
            color: '#64748b',
            fontSize: '1.1rem',
            lineHeight: 1.7,
            marginBottom: '2.5rem',
          }}
        >
          Join 50,000+ students who chose CodingPoint. Enroll today and get access
          to live classes, mentors, and guaranteed placement support.
        </p>
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button
            className="btn-primary"
            style={{ fontSize: '1.05rem', padding: '1rem 2.5rem' }}
          >
            Enroll Now — Free Trial Week
          </button>
          <button className="btn-ghost">Talk to Counsellor</button>
        </div>
      </div>
    </section>
  )
}
