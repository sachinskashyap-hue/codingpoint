import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useScrollY } from '../hooks/useScrollY'

const navItems = [
  { label: 'Courses',        path: '/courses' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Placements',     path: '/placements' },
  { label: 'Corporate',      path: '/corporate' },
  { label: 'About',          path: '/about' },
  { label: 'Contact',        path: '/contact' },
]

const activeStyle = {
  color: '#00ff88',
  textDecoration: 'none',
  fontSize: '0.9rem',
  fontWeight: 600,
  borderBottom: '2px solid #00ff88',
  paddingBottom: '2px',
  transition: 'all 0.2s',
}
const inactiveStyle = {
  color: '#94a3b8',
  textDecoration: 'none',
  fontSize: '0.9rem',
  fontWeight: 400,
  borderBottom: '2px solid transparent',
  paddingBottom: '2px',
  transition: 'all 0.2s',
}

export default function Navbar() {
  const scrollY   = useScrollY()
  const navigate  = useNavigate()
  const isScrolled = scrollY > 40
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: isScrolled || menuOpen ? 'rgba(8,12,20,0.97)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(14px)' : 'none',
      WebkitBackdropFilter: isScrolled ? 'blur(14px)' : 'none',
      borderBottom: isScrolled ? '1px solid #1e293b' : 'none',
      transition: 'all 0.3s ease',
      padding: '1rem 5%',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <div style={{ width: 34, height: 34, background: '#00ff88', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#080c14', fontWeight: 800, fontSize: '1.05rem', fontFamily: "'Space Grotesk', sans-serif" }}>C</span>
          </div>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.15rem', color: '#fff' }}>CodingPoint</span>
        </NavLink>

        {/* Desktop links */}
        <div className="nav-links" style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }}>
          {navItems.map(item => (
            <NavLink key={item.path} to={item.path}
              style={({ isActive }) => isActive ? activeStyle : inactiveStyle}>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* CTA — desktop */}
        <div className="nav-cta" style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-ghost btn-sm"   onClick={() => navigate('/login')}>Log in</button>
          <button className="btn-primary btn-sm" onClick={() => navigate('/get-started')}>Get Started</button>
        </div>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}
          aria-label="Toggle menu">
          <span style={{ display: 'block', width: 24, height: 2, background: '#e2e8f0', marginBottom: 5, transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: '#e2e8f0', marginBottom: 5, opacity: menuOpen ? 0 : 1, transition: 'all 0.3s' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: '#e2e8f0', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{ padding: '1rem 5% 2rem', borderTop: '1px solid #1e293b', display: 'flex', flexDirection: 'column', gap: '0' }}>
          {navItems.map(item => (
            <NavLink key={item.path} to={item.path} onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({
                color: isActive ? '#00ff88' : '#94a3b8', textDecoration: 'none',
                fontSize: '1rem', fontWeight: isActive ? 600 : 400,
                padding: '0.85rem 0', borderBottom: '1px solid #1e293b',
              })}>
              {item.label}
            </NavLink>
          ))}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
            <button className="btn-ghost btn-sm" style={{ flex: 1 }} onClick={() => { navigate('/login');     setMenuOpen(false) }}>Log in</button>
            <button className="btn-primary btn-sm" style={{ flex: 1 }} onClick={() => { navigate('/get-started'); setMenuOpen(false) }}>Get Started</button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-links { display: none !important; }
          .nav-cta   { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
