import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const courseOptions = [
  'Full Stack Development', 'AI & Machine Learning', 'Cloud Computing',
  'Data Science', 'Cybersecurity', 'React Native', 'DevOps & CI/CD', 'UI/UX Design',
]

export default function SignupPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 2-step form
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', course: '', experience: '', goal: '' })
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handle = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors(prev => ({ ...prev, [e.target.name]: '' }))
  }

  const strength = (() => {
    const p = form.password
    if (!p) return { level: 0, label: '', color: '#1e293b' }
    if (p.length < 6) return { level: 1, label: 'Too short', color: '#ef4444' }
    if (p.length < 10) return { level: 2, label: 'Weak', color: '#f59e0b' }
    if (/[A-Z]/.test(p) && /[0-9]/.test(p)) return { level: 4, label: 'Strong', color: '#00ff88' }
    return { level: 3, label: 'Good', color: '#0ea5e9' }
  })()

  const validateStep1 = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!form.email.includes('@')) e.email = 'Enter a valid email'
    if (form.phone && !/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit number'
    if (form.password.length < 6) e.password = 'At least 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep2 = () => {
    const e = {}
    if (!form.course) e.course = 'Please select a course'
    if (!form.goal) e.goal = 'Please tell us your goal'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const nextStep = () => { if (validateStep1()) setStep(2) }
  const handleSubmit = e => {
    e.preventDefault()
    if (!validateStep2()) return
    setLoading(true)
    setTimeout(() => { setLoading(false); navigate('/') }, 1800)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#080c14', display: 'flex', alignItems: 'stretch' }}>

      {/* ── Left Branding Panel ── */}
      <div style={{ flex: 1, background: 'linear-gradient(145deg, #0a0f1a 0%, #0a1a1f 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '5rem', position: 'relative', overflow: 'hidden' }} className="auth-left-panel">
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(0,255,136,0.09) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '5%', left: '-5%', width: 350, height: 350, background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', maxWidth: 460 }}>
          <NavLink to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', marginBottom: '3.5rem' }}>
            <div style={{ width: 38, height: 38, background: '#00ff88', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#080c14', fontWeight: 800, fontSize: '1.1rem', fontFamily: "'Space Grotesk', sans-serif" }}>C</span>
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: '#fff' }}>CodingPoint</span>
          </NavLink>

          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: '1.25rem', letterSpacing: '-1px' }}>
            Start your journey<br /><span style={{ color: '#00ff88' }}>to a tech career.</span>
          </h2>
          <p style={{ color: '#64748b', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '3rem' }}>
            Join 50,000+ students who chose CodingPoint to launch and grow their careers in tech.
          </p>

          {/* Benefit list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { icon: '🆓', text: 'Free 7-day trial — no credit card needed' },
              { icon: '🎯', text: 'Personalized learning path based on your goal' },
              { icon: '🤝', text: 'Dedicated placement support from day one' },
              { icon: '📜', text: 'Industry-recognised certificate upon completion' },
            ].map(b => (
              <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.03)', border: '1px solid #1e293b', borderRadius: 12, padding: '0.85rem 1.1rem' }}>
                <span style={{ fontSize: '1.1rem' }}>{b.icon}</span>
                <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div style={{ width: '100%', maxWidth: 560, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '4rem 3rem', background: '#080c14', overflowY: 'auto' }} className="auth-right-panel">
        <div style={{ width: '100%', maxWidth: 440 }}>

          {/* Mobile logo */}
          <NavLink to="/" style={{ display: 'none', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '2rem' }} className="auth-mobile-logo">
            <div style={{ width: 32, height: 32, background: '#00ff88', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#080c14', fontWeight: 800, fontSize: '1rem', fontFamily: "'Space Grotesk', sans-serif" }}>C</span>
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#fff' }}>CodingPoint</span>
          </NavLink>

          {/* Step indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            {[1, 2].map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: step >= s ? '#00ff88' : '#1e293b', color: step >= s ? '#080c14' : '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, transition: 'all 0.3s' }}>{step > s ? '✓' : s}</div>
                <span style={{ color: step === s ? '#e2e8f0' : '#475569', fontSize: '0.8rem', fontWeight: step === s ? 600 : 400 }}>
                  {s === 1 ? 'Account' : 'Preferences'}
                </span>
                {s < 2 && <div style={{ width: 32, height: 1, background: step > s ? '#00ff88' : '#1e293b', transition: 'background 0.3s', marginLeft: '0.25rem' }} />}
              </div>
            ))}
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginBottom: '0.4rem', letterSpacing: '-0.5px' }}>
            {step === 1 ? 'Create your account' : 'Your learning preferences'}
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '2rem' }}>
            {step === 1
              ? <>Already have an account? <NavLink to="/login" style={{ color: '#00ff88', textDecoration: 'none', fontWeight: 600 }}>Log in</NavLink></>
              : 'Tell us a bit more so we can personalise your experience.'}
          </p>

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <>
              {/* Social */}
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {[{ label: 'Google', icon: '🅖' }, { label: 'GitHub', icon: '⚫' }].map(s => (
                  <button key={s.label} style={{ flex: 1, background: '#0f172a', border: '1px solid #1e293b', color: '#e2e8f0', padding: '0.7rem', borderRadius: 10, fontFamily: 'inherit', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'border-color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = '#334155'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}>
                    <span>{s.icon}</span> {s.label}
                  </button>
                ))}
              </div>
              <Divider />

              {/* Name row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <FormField label="First name" name="firstName" placeholder="Arjun" value={form.firstName} onChange={handle} error={errors.firstName} />
                <FormField label="Last name" name="lastName" placeholder="Sharma" value={form.lastName} onChange={handle} error={errors.lastName} />
              </div>
              <FormField label="Email address" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} error={errors.email} />
              <FormField label="Phone number (optional)" name="phone" type="tel" placeholder="98765 43210" value={form.phone} onChange={handle} error={errors.phone} />

              {/* Password */}
              <div style={{ marginBottom: '0.75rem' }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input name="password" type={showPass ? 'text' : 'password'} placeholder="Create a password" value={form.password} onChange={handle}
                    style={{ width: '100%', background: '#0f172a', border: `1px solid ${errors.password ? '#ef4444' : '#1e293b'}`, borderRadius: 10, padding: '0.8rem 2.75rem 0.8rem 1rem', color: '#e2e8f0', fontSize: '0.95rem', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                    onFocus={e => e.target.style.borderColor = '#00ff88'}
                    onBlur={e => e.target.style.borderColor = errors.password ? '#ef4444' : '#1e293b'} />
                  <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#475569', cursor: 'pointer' }}>{showPass ? '🙈' : '👁️'}</button>
                </div>
                {/* Strength bar */}
                {form.password && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '0.25rem' }}>
                      {[1,2,3,4].map(i => <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= strength.level ? strength.color : '#1e293b', transition: 'background 0.3s' }} />)}
                    </div>
                    <span style={{ color: strength.color, fontSize: '0.75rem' }}>{strength.label}</span>
                  </div>
                )}
                {errors.password && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.password}</p>}
              </div>

              {/* Confirm */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem' }}>Confirm password</label>
                <div style={{ position: 'relative' }}>
                  <input name="confirm" type={showConfirm ? 'text' : 'password'} placeholder="Re-enter password" value={form.confirm} onChange={handle}
                    style={{ width: '100%', background: '#0f172a', border: `1px solid ${errors.confirm ? '#ef4444' : form.confirm && form.confirm === form.password ? '#00ff88' : '#1e293b'}`, borderRadius: 10, padding: '0.8rem 2.75rem 0.8rem 1rem', color: '#e2e8f0', fontSize: '0.95rem', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                    onFocus={e => e.target.style.borderColor = '#00ff88'}
                    onBlur={e => e.target.style.borderColor = '#1e293b'} />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#475569', cursor: 'pointer' }}>{showConfirm ? '🙈' : '👁️'}</button>
                </div>
                {errors.confirm && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.confirm}</p>}
              </div>

              <button type="button" onClick={nextStep} style={{ width: '100%', background: '#00ff88', color: '#080c14', border: 'none', padding: '0.9rem', borderRadius: 10, fontFamily: 'inherit', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.target.style.transform = 'scale(1.02)'; e.target.style.boxShadow = '0 0 30px rgba(0,255,136,0.3)' }}
                onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = 'none' }}>
                Continue →
              </button>
            </>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <form onSubmit={handleSubmit}>
              {/* Course picker */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.75rem' }}>Which course interests you most?</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {courseOptions.map(c => (
                    <button key={c} type="button" onClick={() => { setForm(p => ({ ...p, course: c })); setErrors(p => ({ ...p, course: '' })) }}
                      style={{ background: form.course === c ? 'rgba(0,255,136,0.1)' : '#0f172a', border: `1px solid ${form.course === c ? '#00ff88' : '#1e293b'}`, borderRadius: 10, padding: '0.65rem 0.75rem', color: form.course === c ? '#00ff88' : '#94a3b8', fontSize: '0.8rem', fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left', fontWeight: form.course === c ? 600 : 400, transition: 'all 0.2s' }}>
                      {c}
                    </button>
                  ))}
                </div>
                {errors.course && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.4rem' }}>{errors.course}</p>}
              </div>

              {/* Experience */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem' }}>Your current experience level</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['Beginner', 'Some experience', 'Intermediate', 'Advanced'].map(lvl => (
                    <button key={lvl} type="button" onClick={() => setForm(p => ({ ...p, experience: lvl }))}
                      style={{ background: form.experience === lvl ? 'rgba(0,255,136,0.1)' : '#0f172a', border: `1px solid ${form.experience === lvl ? '#00ff88' : '#1e293b'}`, borderRadius: 100, padding: '0.45rem 1rem', color: form.experience === lvl ? '#00ff88' : '#94a3b8', fontSize: '0.82rem', fontFamily: 'inherit', cursor: 'pointer', fontWeight: form.experience === lvl ? 600 : 400, transition: 'all 0.2s' }}>
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Goal */}
              <div style={{ marginBottom: '1.75rem' }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem' }}>What's your primary goal?</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {['Get a job in tech', 'Switch careers', 'Upskill for a promotion', 'Freelancing / side income', 'Build my own startup'].map(g => (
                    <button key={g} type="button" onClick={() => { setForm(p => ({ ...p, goal: g })); setErrors(p => ({ ...p, goal: '' })) }}
                      style={{ background: form.goal === g ? 'rgba(0,255,136,0.08)' : '#0f172a', border: `1px solid ${form.goal === g ? '#00ff88' : '#1e293b'}`, borderRadius: 10, padding: '0.65rem 1rem', color: form.goal === g ? '#00ff88' : '#94a3b8', fontSize: '0.85rem', fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left', fontWeight: form.goal === g ? 600 : 400, transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${form.goal === g ? '#00ff88' : '#334155'}`, background: form.goal === g ? '#00ff88' : 'transparent', flexShrink: 0, transition: 'all 0.2s' }} />
                      {g}
                    </button>
                  ))}
                </div>
                {errors.goal && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.4rem' }}>{errors.goal}</p>}
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" onClick={() => setStep(1)} style={{ flex: '0 0 auto', background: 'transparent', border: '1px solid #1e293b', color: '#94a3b8', padding: '0.9rem 1.25rem', borderRadius: 10, fontFamily: 'inherit', fontWeight: 500, fontSize: '0.95rem', cursor: 'pointer', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#334155'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}>
                  ← Back
                </button>
                <button type="submit" disabled={loading} style={{ flex: 1, background: loading ? '#00cc6e' : '#00ff88', color: '#080c14', border: 'none', padding: '0.9rem', borderRadius: 10, fontFamily: 'inherit', fontWeight: 700, fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'all 0.2s' }}>
                  {loading ? <><Spinner />Creating account…</> : 'Create Account 🎉'}
                </button>
              </div>
            </form>
          )}

          <p style={{ color: '#334155', fontSize: '0.78rem', textAlign: 'center', marginTop: '1.5rem', lineHeight: 1.6 }}>
            By signing up, you agree to our{' '}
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

function FormField({ label, name, type = 'text', placeholder, value, onChange, error }) {
  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.45rem' }}>{label}</label>
      <input name={name} type={type} placeholder={placeholder} value={value} onChange={onChange}
        style={{ width: '100%', background: '#0f172a', border: `1px solid ${error ? '#ef4444' : '#1e293b'}`, borderRadius: 10, padding: '0.8rem 1rem', color: '#e2e8f0', fontSize: '0.95rem', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
        onFocus={e => e.target.style.borderColor = '#00ff88'}
        onBlur={e => e.target.style.borderColor = error ? '#ef4444' : '#1e293b'} />
      {error && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.3rem' }}>{error}</p>}
    </div>
  )
}

function Divider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
      <div style={{ flex: 1, height: 1, background: '#1e293b' }} />
      <span style={{ color: '#475569', fontSize: '0.8rem' }}>or continue with email</span>
      <div style={{ flex: 1, height: 1, background: '#1e293b' }} />
    </div>
  )
}

function Spinner() {
  return <div style={{ width: 16, height: 16, border: '2px solid rgba(8,12,20,0.3)', borderTop: '2px solid #080c14', borderRadius: '50%', animation: 'spin 0.6s linear infinite', flexShrink: 0 }}>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
}
