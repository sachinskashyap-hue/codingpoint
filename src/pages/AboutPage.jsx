const team = [
  { name: 'Rohit Sharma', role: 'CEO & Co-Founder', bio: 'Ex-Google PM. IIT Bombay. 10+ years in EdTech & product.', avatar: 'RS', gradient: 'linear-gradient(135deg,#00ff88,#0ea5e9)' },
  { name: 'Divya Nair', role: 'CTO & Co-Founder', bio: 'Ex-Amazon SDE III. Built ML infra serving 100M+ requests/day.', avatar: 'DN', gradient: 'linear-gradient(135deg,#7c3aed,#f472b6)' },
  { name: 'Arjun Mehta', role: 'Head of Curriculum', bio: '15+ years of software engineering. Built courses used by 200K+ learners.', avatar: 'AM', gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
  { name: 'Priya Iyer', role: 'Head of Placements', bio: 'Former recruiter at Flipkart & Razorpay. Placed 5000+ engineers.', avatar: 'PI', gradient: 'linear-gradient(135deg,#06b6d4,#00ff88)' },
]

const values = [
  { icon: '🎯', title: 'Outcome First', desc: 'Every course decision is made with one question: will this help our students get hired?' },
  { icon: '🔬', title: 'Always Current', desc: 'Our curriculum is reviewed every quarter with active engineers at top companies.' },
  { icon: '🤝', title: 'Community Driven', desc: 'A thriving 50K+ Discord community where graduates mentor new students.' },
  { icon: '🏆', title: 'Excellence', desc: 'We hold ourselves to the highest standard — 4.8+ average course rating across 200K reviews.' },
]

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#080c14', paddingTop: '5rem' }}>
      {/* Hero */}
      <div style={{ padding: '4rem 5% 3rem', background: '#0a0f1a', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(0,255,136,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', position: 'relative' }} className="about-hero-grid">
          <div>
            <p className="section-label">Our Story</p>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', marginBottom: '1.5rem' }}>
              Built by Engineers,<br /><span style={{ color: '#00ff88' }}>For Engineers.</span>
            </h1>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              CodingPoint was founded in 2019 by a team of engineers who were frustrated with the gap between what colleges teach and what the industry actually needs.
            </p>
            <p style={{ color: '#64748b', lineHeight: 1.8 }}>
              Starting with just 50 students and a single Full Stack course, we've grown into India's fastest-growing EdTech platform — training 50,000+ students and placing them at top companies like Google, Amazon, Microsoft, and Razorpay.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[{ v: '2019', l: 'Founded' }, { v: '50K+', l: 'Students' }, { v: '8', l: 'Courses' }, { v: '₹42 LPA', l: 'Top Package' }].map(s => (
              <div key={s.l} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 14, padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ color: '#00ff88', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: '1.75rem', marginBottom: '0.25rem' }}>{s.v}</div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){.about-hero-grid{grid-template-columns:1fr!important}}`}</style>
      </div>

      {/* Values */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '5rem 5%' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label">Our Values</p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#fff' }}>What We Stand For</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {values.map(v => (
            <div key={v.title} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '2rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{v.icon}</div>
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '0.6rem' }}>{v.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.6 }}>{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Team */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label">Leadership</p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#fff' }}>Meet the Team</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {team.map(m => (
            <div key={m.name} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '2rem', textAlign: 'center', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: m.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.25rem', color: '#080c14', margin: '0 auto 1rem' }}>{m.avatar}</div>
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>{m.name}</h3>
              <div style={{ color: '#00ff88', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.75rem' }}>{m.role}</div>
              <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6 }}>{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
