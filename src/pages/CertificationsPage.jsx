const certs = [
  { icon: '☁️', name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', color: '#f59e0b', level: 'Associate', duration: '3 months prep', jobs: '45,000+ jobs', logo: 'AWS' },
  { icon: '🤖', name: 'TensorFlow Developer', issuer: 'Google', color: '#0ea5e9', level: 'Professional', duration: '4 months prep', jobs: '28,000+ jobs', logo: 'TF' },
  { icon: '🔒', name: 'Certified Ethical Hacker', issuer: 'EC-Council', color: '#ef4444', level: 'Professional', duration: '4 months prep', jobs: '32,000+ jobs', logo: 'CEH' },
  { icon: '☁️', name: 'Azure Fundamentals AZ-900', issuer: 'Microsoft', color: '#06b6d4', level: 'Beginner', duration: '6 weeks prep', jobs: '38,000+ jobs', logo: 'AZ' },
  { icon: '⚙️', name: 'Certified Kubernetes Admin', issuer: 'CNCF', color: '#84cc16', level: 'Advanced', duration: '3 months prep', jobs: '22,000+ jobs', logo: 'CKA' },
  { icon: '📊', name: 'Google Data Analytics', issuer: 'Google', color: '#7c3aed', level: 'Professional', duration: '5 months prep', jobs: '55,000+ jobs', logo: 'GDA' },
]

export default function CertificationsPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#080c14', paddingTop: '5rem' }}>
      {/* Hero */}
      <div style={{ padding: '4rem 5% 2rem', textAlign: 'center', background: '#0a0f1a', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(0,255,136,0.05) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <p className="section-label">Credentials</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', marginBottom: '1rem' }}>
            Industry-Recognised <span style={{ color: '#00ff88' }}>Certifications</span>
          </h1>
          <p style={{ color: '#64748b', maxWidth: 540, margin: '0 auto', lineHeight: 1.7, fontSize: '1rem' }}>
            Earn globally recognised credentials from AWS, Google, Microsoft, and more. Our curriculum is designed specifically around each exam blueprint.
          </p>
        </div>
      </div>

      {/* Cert Cards */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 5%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {certs.map(cert => (
            <div key={cert.name} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, overflow: 'hidden', transition: 'transform 0.3s, border-color 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = cert.color + '55' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = '#1e293b' }}>
              <div style={{ height: 6, background: `linear-gradient(90deg, ${cert.color}, ${cert.color}66)` }} />
              <div style={{ padding: '1.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '2rem' }}>{cert.icon}</span>
                  <div style={{ background: cert.color + '18', color: cert.color, fontSize: '0.72rem', fontWeight: 700, padding: '0.25rem 0.65rem', borderRadius: 6 }}>{cert.level}</div>
                </div>
                <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.3rem' }}>{cert.name}</h3>
                <p style={{ color: '#64748b', fontSize: '0.82rem', marginBottom: '1.25rem' }}>Issued by {cert.issuer}</p>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                  <span style={{ color: '#64748b', fontSize: '0.8rem' }}>⏱ {cert.duration}</span>
                  <span style={{ color: '#64748b', fontSize: '0.8rem' }}>💼 {cert.jobs}</span>
                </div>
                <button style={{ width: '100%', background: 'transparent', border: `1px solid ${cert.color}55`, color: cert.color, padding: '0.6rem', borderRadius: 8, fontFamily: 'inherit', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.target.style.background = cert.color; e.target.style.color = '#080c14' }}
                  onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = cert.color }}>
                  Start Prep →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nasscom badge section */}
      <div style={{ background: '#0a0f1a', padding: '4rem 5%', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏅</div>
          <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: '1rem' }}>Also Recognised by Nasscom & NIELIT</h2>
          <p style={{ color: '#64748b', lineHeight: 1.7, marginBottom: '2rem' }}>CodingPoint's own certification is recognised by Nasscom and NIELIT — India's apex bodies for IT skill development. Add them to your LinkedIn profile with a verifiable credential ID.</p>
          <button className="btn-primary">View Sample Certificate</button>
        </div>
      </div>
    </div>
  )
}
