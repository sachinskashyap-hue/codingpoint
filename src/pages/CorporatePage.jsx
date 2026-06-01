import { corporateFeatures } from '../data/siteData'

const plans = [
  { name: 'Starter', price: '₹49,999', per: '/month', seats: 'Up to 10 seats', features: ['5 courses access', 'Monthly progress reports', 'Email support', 'Shared instructor sessions'], color: '#0ea5e9', cta: 'Get Started' },
  { name: 'Business', price: '₹1,49,999', per: '/month', seats: 'Up to 50 seats', features: ['All courses + live labs', 'Dedicated account manager', 'Custom learning paths', 'Weekly sync calls', 'Slack workspace access', 'Analytics dashboard'], color: '#00ff88', cta: 'Most Popular', popular: true },
  { name: 'Enterprise', price: 'Custom', per: '', seats: 'Unlimited seats', features: ['White-label LMS option', 'On-site instructor visits', 'Custom curriculum design', 'SLA-backed support', 'Executive reporting', 'Nasscom-aligned tracks'], color: '#7c3aed', cta: 'Contact Sales' },
]

const logos = ['Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini']

export default function CorporatePage() {
  return (
    <div style={{ minHeight: '100vh', background: '#080c14', paddingTop: '5rem' }}>
      {/* Hero */}
      <div style={{ padding: '4rem 5% 3rem', textAlign: 'center', background: '#0a0f1a', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <p className="section-label">For Organizations</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', marginBottom: '1rem' }}>Upskill Your Entire Team</h1>
          <p style={{ color: '#64748b', maxWidth: 540, margin: '0 auto 2rem', lineHeight: 1.7 }}>Custom learning programs designed with your L&D team. From onboarding bootcamps to advanced upskilling — at scale.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary">Request a Demo</button>
            <button className="btn-ghost">Download Brochure</button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 5%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {corporateFeatures.map(f => (
            <div key={f.title} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '2rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{f.icon}</div>
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '0.75rem' }}>{f.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label">Pricing</p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#fff' }}>Transparent, Flexible Plans</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {plans.map(plan => (
            <div key={plan.name} style={{ background: plan.popular ? `linear-gradient(135deg, ${plan.color}12, #0f172a)` : '#0f172a', border: `1px solid ${plan.popular ? plan.color + '44' : '#1e293b'}`, borderRadius: 20, padding: '2rem', position: 'relative', display: 'flex', flexDirection: 'column' }}>
              {plan.popular && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: plan.color, color: '#080c14', fontSize: '0.72rem', fontWeight: 700, padding: '0.25rem 1rem', borderRadius: 100, whiteSpace: 'nowrap' }}>Most Popular</div>}
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.15rem', marginBottom: '0.5rem' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '0.35rem' }}>
                  <span style={{ color: plan.color, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: '1.75rem' }}>{plan.price}</span>
                  <span style={{ color: '#64748b', fontSize: '0.85rem' }}>{plan.per}</span>
                </div>
                <div style={{ color: '#64748b', fontSize: '0.82rem' }}>{plan.seats}</div>
              </div>
              <div style={{ flexGrow: 1, marginBottom: '1.5rem' }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', gap: '0.5rem', color: '#94a3b8', fontSize: '0.875rem', marginBottom: '0.6rem' }}>
                    <span style={{ color: plan.color, flexShrink: 0 }}>✓</span>{f}
                  </div>
                ))}
              </div>
              <button style={{ width: '100%', background: plan.popular ? plan.color : 'transparent', color: plan.popular ? '#080c14' : plan.color, border: `1px solid ${plan.color}`, padding: '0.75rem', borderRadius: 100, fontFamily: 'inherit', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { if (!plan.popular) { e.target.style.background = plan.color; e.target.style.color = '#080c14' } }}
                onMouseLeave={e => { if (!plan.popular) { e.target.style.background = 'transparent'; e.target.style.color = plan.color } }}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Client logos */}
        <div style={{ textAlign: 'center', padding: '3rem 0', borderTop: '1px solid #1e293b' }}>
          <p style={{ color: '#475569', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Trusted by leading enterprises</p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {logos.map(l => <div key={l} style={{ background: '#0f172a', border: '1px solid #1e293b', color: '#64748b', padding: '0.5rem 1.25rem', borderRadius: 100, fontSize: '0.85rem' }}>{l}</div>)}
          </div>
        </div>
      </div>
    </div>
  )
}
