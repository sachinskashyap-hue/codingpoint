import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); navigate('/') }, 1500)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#080c14', display: 'flex', alignItems: 'stretch' }}>

      {/* ── Left Panel — Branding ── */}
      <div style={{ flex: 1, background: 'linear-gradient(135deg, #0a0f1a 0%, #0d1f12 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '5rem', position: 'relative', overflow: 'hidden' }} className="auth-left-panel">
        {/* Grid pattern */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />
        {/* Glow */}
        <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(0,255,136,0.1) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '10%', right: '-5%', width: 300, height: 300, background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', maxWidth: 480 }}>
          {/* Logo */}
          <NavLink to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', marginBottom: '3.5rem' }}>
            <div style={{ width: 38, height: 38, background: '#00ff88', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#080c14', fontWeight: 800, fontSize: '1.1rem', fontFamily: "'Space Grotesk', sans-serif" }}>C</span>
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: '#fff' }}>CodingPoint</span>
          </NavLink>

          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: '1.25rem', letterSpacing: '-1px' }}>
            Welcome back.<br /><span style={{ color: '#00ff88' }}>Keep building.</span>
          </h2>
          <p style={{ color: '#64748b', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '3rem' }}>
            Log in to access your courses, track progress, download certificates, and connect with your placement counsellor.
          </p>

          {/* Stats chips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { icon: '🎓', text: '50,000+ students learning today' },
              { icon: '🏆', text: '94% placement rate across all courses' },
              { icon: '📜', text: 'Certifications recognised by top companies' },
            ].map(s => (
              <div key={s.text} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.03)', border: '1px solid #1e293b', borderRadius: 12, padding: '0.85rem 1.1rem' }}>
                <span style={{ fontSize: '1.1rem' }}>{s.icon}</span>
                <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Panel — Form ── */}
      <div style={{ width: '100%', maxWidth: 520, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 3rem', background: '#080c14', overflowY: 'auto' }} className="auth-right-panel">
        <div style={{ width: '100%', maxWidth: 400 }}>
          {/* Mobile logo (hidden on desktop) */}
          <NavLink to="/" style={{ display: 'none', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '2rem' }} className="auth-mobile-logo">
            <div style={{ width: 32, height: 32, background: '#00ff88', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#080c14', fontWeight: 800, fontSize: '1rem', fontFamily: "'Space Grotesk', sans-serif" }}>C</span>
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#fff' }}>CodingPoint</span>
          </NavLink>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginBottom: '0.4rem', letterSpacing: '-0.5px' }}>Log in</h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Don't have an account?{' '}
            <NavLink to="/signup" style={{ color: '#00ff88', textDecoration: 'none', fontWeight: 600 }}>Sign up free</NavLink>
          </p>

          {/* Social login */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {[{ label: 'Google', icon: '🅖' }, { label: 'GitHub', icon: '⚫' }].map(s => (
              <button key={s.label} style={{ flex: 1, background: '#0f172a', border: '1px solid #1e293b', color: '#e2e8f0', padding: '0.7rem', borderRadius: 10, fontFamily: 'inherit', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#334155'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}>
                <span style={{ fontSize: '1rem' }}>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ flex: 1, height: 1, background: '#1e293b' }} />
            <span style={{ color: '#475569', fontSize: '0.8rem' }}>or continue with email</span>
            <div style={{ flex: 1, height: 1, background: '#1e293b' }} />
          </div>

          {/* Error */}
          {error && (
            <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '0.75rem 1rem', color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem' }}>
              ⚠️ {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <AuthInput label="Email address" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500 }}>Password</label>
                <a href="#" style={{ color: '#00ff88', fontSize: '0.8rem', textDecoration: 'none' }}>Forgot password?</a>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  name="password" type={showPass ? 'text' : 'password'} placeholder="••••••••"
                  value={form.password} onChange={handleChange}
                  style={{ width: '100%', background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, padding: '0.8rem 2.75rem 0.8rem 1rem', color: '#e2e8f0', fontSize: '0.95rem', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = '#00ff88'}
                  onBlur={e => e.target.style.borderColor = '#1e293b'}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: '1rem' }}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} style={{ width: '100%', background: loading ? '#00cc6e' : '#00ff88', color: '#080c14', border: 'none', padding: '0.9rem', borderRadius: 10, fontFamily: 'inherit', fontWeight: 700, fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              {loading ? <><Spinner />Logging in…</> : 'Log In →'}
            </button>
          </form>

          <p style={{ color: '#334155', fontSize: '0.78rem', textAlign: 'center', marginTop: '1.5rem', lineHeight: 1.6 }}>
            By logging in, you agree to our{' '}
            <a href="#" style={{ color: '#475569', textDecoration: 'underline' }}>Terms of Service</a> and{' '}
            <a href="#" style={{ color: '#475569', textDecoration: 'underline' }}>Privacy Policy</a>.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .auth-left-panel { display: none !important; }
          .auth-right-panel { max-width: 100% !important; padding: 2rem 1.5rem !important; }
          .auth-mobile-logo { display: flex !important; }
        }
      `}</style>
    </div>
  )
}

function AuthInput({ label, name, type = 'text', placeholder, value, onChange }) {
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem' }}>{label}</label>
      <input
        name={name} type={type} placeholder={placeholder} value={value} onChange={onChange}
        style={{ width: '100%', background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, padding: '0.8rem 1rem', color: '#e2e8f0', fontSize: '0.95rem', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
        onFocus={e => e.target.style.borderColor = '#00ff88'}
        onBlur={e => e.target.style.borderColor = '#1e293b'}
      />
    </div>
  )
}

function Spinner() {
  return <div style={{ width: 16, height: 16, border: '2px solid rgba(8,12,20,0.3)', borderTop: '2px solid #080c14', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }}>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
}
