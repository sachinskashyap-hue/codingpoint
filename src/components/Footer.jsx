import { NavLink } from 'react-router-dom'

const footerColumns = [
  {
    title: 'Courses',
    links: [
      { label: 'Full Stack Dev',   to: '/courses' },
      { label: 'Data Science',     to: '/courses' },
      { label: 'Cloud Computing',  to: '/courses' },
      { label: 'AI & ML',          to: '/courses' },
      { label: 'DevOps',           to: '/courses' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us',   to: '/about' },
      { label: 'Careers',    to: '/about' },
      { label: 'Blog',       to: '/about' },
      { label: 'Contact',    to: '/contact' },
    ],
  },
  {
    title: 'Programs',
    links: [
      { label: 'Placements',      to: '/placements' },
      { label: 'Certifications',  to: '/certifications' },
      { label: 'Corporate',       to: '/corporate' },
      { label: 'Get Started',     to: '/get-started' },
    ],
  },
]

const socialLinks = ['Twitter', 'LinkedIn', 'Instagram', 'YouTube']

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #1e293b', padding: '3rem 5%', background: '#080c14' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '2rem' }}>

          {/* Brand */}
          <div>
            <NavLink to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '1rem' }}>
              <div style={{ width: 32, height: 32, background: '#00ff88', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#080c14', fontWeight: 800, fontSize: '1rem', fontFamily: "'Space Grotesk', sans-serif" }}>C</span>
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#fff' }}>CodingPoint</span>
            </NavLink>
            <p style={{ color: '#475569', fontSize: '0.875rem', lineHeight: 1.7, maxWidth: 280 }}>
              India's leading EdTech platform for IT & software careers. Train. Certify. Get Placed.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
              <NavLink to="/login"       style={{ background: 'transparent', border: '1px solid #334155', color: '#94a3b8', padding: '0.45rem 1rem', borderRadius: 100, fontSize: '0.82rem', textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='#00ff88'; e.currentTarget.style.color='#00ff88' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='#334155'; e.currentTarget.style.color='#94a3b8' }}>
                Log in
              </NavLink>
              <NavLink to="/get-started" style={{ background: '#00ff88', border: 'none', color: '#080c14', padding: '0.45rem 1rem', borderRadius: 100, fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none', transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity='0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity='1'}>
                Get Started
              </NavLink>
            </div>
          </div>

          {footerColumns.map(col => (
            <div key={col.title}>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1rem' }}>{col.title}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {col.links.map(link => (
                  <NavLink key={link.label} to={link.to}
                    style={{ color: '#475569', fontSize: '0.875rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#00ff88'}
                    onMouseLeave={e => e.currentTarget.style.color = '#475569'}>
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #1e293b', marginBottom: '1.5rem' }} />

        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#334155', fontSize: '0.8rem' }}>© 2025 CodingPoint. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {socialLinks.map(s => (
              <a key={s} href="#" style={{ color: '#334155', fontSize: '0.8rem', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#00ff88'}
                onMouseLeave={e => e.target.style.color = '#334155'}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
