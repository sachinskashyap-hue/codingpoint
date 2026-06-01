import { placementStats, testimonials, companies } from '../data/siteData'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { useCountUp } from '../hooks/useCountUp'

const placedStudents = [
  { name: 'Aditya Singh', role: 'Software Engineer', company: 'Google', package: '₹28 LPA', course: 'Full Stack Dev', avatar: 'AS', gradient: 'linear-gradient(135deg,#00ff88,#0ea5e9)', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face' },
  { name: 'Sneha Kapoor', role: 'Data Analyst', company: 'Razorpay', package: '₹14 LPA', course: 'Data Science', avatar: 'SK', gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)', img: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=80&h=80&fit=crop&crop=face' },
  { name: 'Rohan Gupta', role: 'Cloud Architect', company: 'Microsoft', package: '₹32 LPA', course: 'Cloud Computing', avatar: 'RG', gradient: 'linear-gradient(135deg,#0ea5e9,#7c3aed)', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face' },
  { name: 'Priya Sharma', role: 'SDE II', company: 'Amazon', package: '₹24 LPA', course: 'Full Stack Dev', avatar: 'PS', gradient: 'linear-gradient(135deg,#7c3aed,#f472b6)', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face' },
  { name: 'Vikram Reddy', role: 'ML Engineer', company: 'Flipkart', package: '₹19 LPA', course: 'AI & ML', avatar: 'VR', gradient: 'linear-gradient(135deg,#84cc16,#06b6d4)', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face' },
  { name: 'Anjali Verma', role: 'DevOps Engineer', company: 'Infosys', package: '₹12 LPA', course: 'DevOps', avatar: 'AV', gradient: 'linear-gradient(135deg,#06b6d4,#00ff88)', img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face' },
]

const timeline = [
  { step: '01', title: 'Resume Building', desc: 'Our experts craft a recruiter-approved resume tailored to your target roles and experience level.', icon: '📄' },
  { step: '02', title: 'Mock Interviews', desc: '3 rounds of live mock interviews with engineers from FAANG companies. Detailed feedback after each.', icon: '🎙️' },
  { step: '03', title: 'Company Referrals', desc: 'Direct referrals to 200+ hiring partners. We match you to roles aligned with your skills.', icon: '🤝' },
  { step: '04', title: 'Offer Negotiation', desc: 'Our counsellors help you negotiate salary packages — average uplift of 23%.', icon: '💰' },
]

const extendedStats = [
  { value: '50,000+', label: 'Students Placed', icon: '🎓' },
  { value: '94%', label: 'Placement Rate', icon: '📈' },
  { value: '200+', label: 'Hiring Partners', icon: '🏢' },
  { value: '₹42 LPA', label: 'Highest Package', icon: '💎' },
  { value: '₹8.5 LPA', label: 'Average Package', icon: '💼' },
  { value: '90 Days', label: 'Avg Time to Offer', icon: '⚡' },
]

function AnimatedStat({ stat, animate }) {
  const isNumeric = /\d/.test(stat.value)
  const count = useCountUp(stat.value, 2000, animate && isNumeric)
  const suffix = stat.value.replace(/[0-9,]/g, '')
  return (
    <div style={{ textAlign: 'center', background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '2rem 1rem' }}>
      <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{stat.icon}</div>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: '#00ff88', letterSpacing: '-1px' }}>
        {animate && isNumeric ? `${count.toLocaleString()}${suffix}` : stat.value}
      </div>
      <div style={{ color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>{stat.label}</div>
    </div>
  )
}

export default function PlacementsPage() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 })

  return (
    <div style={{ minHeight: '100vh', background: '#080c14', paddingTop: '5rem' }}>

      {/* ── Hero Banner with Background Image ── */}
      <div style={{ position: 'relative', padding: '5rem 5%', overflow: 'hidden', background: '#0a0f1a' }}>
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1400&h=500&fit=crop&crop=center"
          alt="Students celebrating placement"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.08 }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,255,136,0.05) 0%, rgba(124,58,237,0.05) 100%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', textAlign: 'center' }}>
          <p className="section-label">Placement Program</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', color: '#fff', marginBottom: '1.25rem' }}>
            We Don't Just Train —<br />
            <span style={{ color: '#00ff88' }}>We Place You.</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: 580, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            94% of CodingPoint graduates land their dream job within 90 days of completing their course. Our placement cell is dedicated to your success.
          </p>
          <button className="btn-primary" style={{ fontSize: '1.05rem', padding: '1rem 2.5rem' }}>
            Explore Programs →
          </button>
        </div>
      </div>

      {/* ── Stats Grid ── */}
      <div ref={ref} style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 5%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '1rem' }}>
          {extendedStats.map(stat => <AnimatedStat key={stat.label} stat={stat} animate={isVisible} />)}
        </div>
      </div>

      {/* ── Placement Process Timeline ── */}
      <div style={{ background: '#0a0f1a', padding: '5rem 5%' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p className="section-label">How It Works</p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#fff' }}>Your Placement Journey</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {timeline.map((t, i) => (
              <div key={t.step} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '2rem', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: '2.5rem', color: '#00ff8812', lineHeight: 1 }}>{t.step}</div>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t.icon}</div>
                <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.6rem' }}>{t.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.6 }}>{t.desc}</p>
                {i < timeline.length - 1 && (
                  <div style={{ display: 'none' }} className="timeline-arrow" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Success Stories (with images) ── */}
      <div style={{ padding: '5rem 5%', background: '#080c14' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p className="section-label">Success Stories</p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#fff' }}>Students Who Made It</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {placedStudents.map(s => (
              <div key={s.name} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, overflow: 'hidden', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = '#334155' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = '#1e293b' }}>
                {/* Card top with company colour band */}
                <div style={{ background: 'linear-gradient(135deg, #1e293b, #0f2a3a)', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid #1e293b' }}>
                  <img
                    src={s.img}
                    alt={s.name}
                    onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                    style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '2px solid #1e293b', flexShrink: 0 }}
                  />
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: s.gradient, display: 'none', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', color: '#080c14', flexShrink: 0 }}>{s.avatar}</div>
                  <div>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>{s.name}</div>
                    <div style={{ color: '#64748b', fontSize: '0.8rem' }}>{s.role}</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.78rem', marginTop: '0.15rem' }}>via {s.course}</div>
                  </div>
                </div>
                <div style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>Company</div>
                    <div style={{ color: '#fff', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{s.company}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>Package</div>
                    <div style={{ color: '#00ff88', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.1rem' }}>{s.package}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Hiring Partners with logos/tags ── */}
      <div style={{ background: '#0a0f1a', padding: '5rem 5%' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <p className="section-label">Hiring Partners</p>
          <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2rem)', color: '#fff', marginBottom: '0.75rem' }}>200+ Companies Trust CodingPoint</h2>
          <p style={{ color: '#64748b', marginBottom: '2.5rem', fontSize: '0.95rem' }}>Our graduates are working at India's top product companies and global tech giants.</p>
          {/* Partner logo image banner */}
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '2rem', marginBottom: '2rem', overflow: 'hidden', position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=200&fit=crop&crop=center"
              alt="Corporate offices — our hiring partners"
              style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 10, opacity: 0.35 }}
            />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                {companies.map(c => (
                  <div key={c} style={{ background: 'rgba(8,12,20,0.85)', border: '1px solid #334155', color: '#e2e8f0', padding: '0.4rem 1rem', borderRadius: 100, fontSize: '0.85rem', fontWeight: 500, backdropFilter: 'blur(4px)' }}>{c}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Placement Guarantee Banner ── */}
      <div style={{ padding: '5rem 5%', background: '#080c14' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ background: 'linear-gradient(135deg, #0f172a, #0a2010)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: 20, padding: '3rem', display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop&crop=center"
              alt="Team collaboration"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.05 }}
            />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: 100, padding: '0.35rem 0.9rem', marginBottom: '1rem' }}>
                <span style={{ color: '#00ff88', fontSize: '0.8rem', fontWeight: 600 }}>🛡️ Placement Guarantee</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: '#fff', marginBottom: '0.75rem' }}>Get Placed or Get 100% Refund</h2>
              <p style={{ color: '#64748b', lineHeight: 1.7, fontSize: '0.95rem' }}>
                We're so confident in our placement program that we offer a full money-back guarantee. If you complete the course, submit all assignments, and attend all placement sessions but don't get placed within 6 months — you get a full refund.
              </p>
            </div>
            <div style={{ position: 'relative', textAlign: 'center', flexShrink: 0 }}>
              <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🏆</div>
              <div style={{ color: '#00ff88', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem' }}>100%</div>
              <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Refund Guarantee</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
