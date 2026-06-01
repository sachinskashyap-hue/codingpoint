import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { courses } from '../data/siteData'

const goals = [
  { icon: '💼', title: 'Get a Tech Job', desc: 'Land your first role or switch into software engineering' },
  { icon: '📈', title: 'Advance My Career', desc: 'Upskill for a promotion or senior role' },
  { icon: '🚀', title: 'Build a Startup', desc: 'Gain technical skills to bring your product idea to life' },
  { icon: '🌍', title: 'Work Remotely', desc: 'Develop in-demand skills for remote & freelance work' },
]

const timelines = ['I want to start immediately', 'Within next 1 month', '1–3 months', 'Just exploring']

const steps = ['Choose your goal', 'Pick a course', 'Set your timeline', "You're all set!"]

export default function GetStartedPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState({ goal: '', course: null, timeline: '' })
  const [exiting, setExiting] = useState(false)

  const canNext = () => {
    if (step === 0) return !!selected.goal
    if (step === 1) return !!selected.course
    if (step === 2) return !!selected.timeline
    return true
  }

  const next = () => {
    if (step < 3) setStep(s => s + 1)
  }

  const finish = () => {
    setExiting(true)
    setTimeout(() => navigate('/signup'), 600)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#080c14', display: 'flex', flexDirection: 'column', paddingTop: '5rem', position: 'relative', overflow: 'hidden' }}>
      {/* Background glows */}
      <div style={{ position: 'fixed', top: '20%', right: '5%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', bottom: '10%', left: '5%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 780, margin: '0 auto', width: '100%', padding: '3rem 5% 6rem', flex: 1, opacity: exiting ? 0 : 1, transform: exiting ? 'scale(0.97)' : 'scale(1)', transition: 'all 0.5s ease' }}>

        {/* Back to home */}
        <NavLink to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#64748b', textDecoration: 'none', fontSize: '0.875rem', marginBottom: '2.5rem', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = '#00ff88'}
          onMouseLeave={e => e.currentTarget.style.color = '#64748b'}>
          ← Back to home
        </NavLink>

        {/* Progress bar */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            {steps.map((s, i) => (
              <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', flex: 1 }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: i < step ? '#00ff88' : i === step ? 'rgba(0,255,136,0.15)' : '#0f172a', border: `2px solid ${i <= step ? '#00ff88' : '#1e293b'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: i < step ? '#080c14' : i === step ? '#00ff88' : '#475569', transition: 'all 0.4s' }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: '0.7rem', color: i === step ? '#e2e8f0' : '#475569', textAlign: 'center', display: 'none' }} className="step-label">{s}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 4, background: '#1e293b', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'linear-gradient(90deg, #00ff88, #0ea5e9)', borderRadius: 2, width: `${(step / (steps.length - 1)) * 100}%`, transition: 'width 0.5s ease' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.4rem' }}>
            <span style={{ color: '#475569', fontSize: '0.78rem' }}>Step {step + 1} of {steps.length}</span>
            <span style={{ color: '#00ff88', fontSize: '0.78rem', fontWeight: 600 }}>{steps[step]}</span>
          </div>
        </div>

        {/* ── STEP 0: Goal ── */}
        {step === 0 && (
          <div>
            <div style={{ marginBottom: '2.5rem' }}>
              <p className="section-label">Let's personalise your path</p>
              <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: '#fff', marginBottom: '0.75rem' }}>What's your main goal?</h1>
              <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.7 }}>We'll build a learning roadmap tailored specifically to where you want to go.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
              {goals.map(g => (
                <button key={g.title} type="button" onClick={() => setSelected(p => ({ ...p, goal: g.title }))}
                  style={{ background: selected.goal === g.title ? 'rgba(0,255,136,0.08)' : '#0f172a', border: `2px solid ${selected.goal === g.title ? '#00ff88' : '#1e293b'}`, borderRadius: 16, padding: '1.5rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', transform: selected.goal === g.title ? 'scale(1.02)' : 'scale(1)' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{g.icon}</div>
                  <h3 style={{ color: selected.goal === g.title ? '#00ff88' : '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '0.35rem', fontSize: '1rem' }}>{g.title}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.5 }}>{g.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── STEP 1: Course ── */}
        {step === 1 && (
          <div>
            <div style={{ marginBottom: '2.5rem' }}>
              <p className="section-label">Curriculum</p>
              <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: '#fff', marginBottom: '0.75rem' }}>Pick your first course</h1>
              <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.7 }}>You can always add more later. Start with what excites you most.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
              {courses.map(c => (
                <button key={c.title} type="button" onClick={() => setSelected(p => ({ ...p, course: c }))}
                  style={{ background: selected.course?.title === c.title ? `${c.color}12` : '#0f172a', border: `2px solid ${selected.course?.title === c.title ? c.color : '#1e293b'}`, borderRadius: 14, padding: '1.25rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', transform: selected.course?.title === c.title ? 'scale(1.02)' : 'scale(1)' }}>
                  <div style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>{c.icon}</div>
                  <div style={{ color: selected.course?.title === c.title ? c.color : '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{c.title}</div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem' }}>{c.duration} · {c.level}</div>
                  {selected.course?.title === c.title && (
                    <div style={{ marginTop: '0.6rem', color: c.color, fontSize: '0.78rem', fontWeight: 600 }}>✓ Selected</div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── STEP 2: Timeline ── */}
        {step === 2 && (
          <div>
            <div style={{ marginBottom: '2.5rem' }}>
              <p className="section-label">Almost there</p>
              <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: '#fff', marginBottom: '0.75rem' }}>When do you want to start?</h1>
              <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.7 }}>We'll set up your schedule and send you the right resources at the right time.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: 500 }}>
              {timelines.map(t => (
                <button key={t} type="button" onClick={() => setSelected(p => ({ ...p, timeline: t }))}
                  style={{ background: selected.timeline === t ? 'rgba(0,255,136,0.08)' : '#0f172a', border: `2px solid ${selected.timeline === t ? '#00ff88' : '#1e293b'}`, borderRadius: 12, padding: '1.1rem 1.25rem', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.85rem', transition: 'all 0.2s' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${selected.timeline === t ? '#00ff88' : '#334155'}`, background: selected.timeline === t ? '#00ff88' : 'transparent', flexShrink: 0, transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {selected.timeline === t && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#080c14' }} />}
                  </div>
                  <span style={{ color: selected.timeline === t ? '#00ff88' : '#e2e8f0', fontSize: '0.95rem', fontWeight: selected.timeline === t ? 600 : 400 }}>{t}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── STEP 3: Summary / Done ── */}
        {step === 3 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem', animation: 'bounce 0.6s ease' }}>🎉</div>
            <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#fff', marginBottom: '1rem' }}>
              You're all set, let's go!
            </h1>
            <p style={{ color: '#64748b', lineHeight: 1.7, maxWidth: 480, margin: '0 auto 2.5rem', fontSize: '0.95rem' }}>
              Here's your personalised plan. Create a free account to lock this in and start your trial.
            </p>

            {/* Summary card */}
            <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 20, padding: '2rem', textAlign: 'left', marginBottom: '2rem', maxWidth: 480, margin: '0 auto 2rem' }}>
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '1.25rem', fontSize: '1rem' }}>📋 Your Learning Plan</h3>
              {[
                { label: 'Goal', value: selected.goal, icon: '🎯' },
                { label: 'Course', value: selected.course?.title, icon: selected.course?.icon || '📚' },
                { label: 'Duration', value: selected.course?.duration, icon: '⏱' },
                { label: 'Start', value: selected.timeline, icon: '📅' },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid #1e293b22' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
                    <span>{row.icon}</span>{row.label}
                  </div>
                  <div style={{ color: '#e2e8f0', fontSize: '0.875rem', fontWeight: 600, textAlign: 'right', maxWidth: '55%' }}>{row.value}</div>
                </div>
              ))}
              {/* Price */}
              {selected.course && (
                <div style={{ marginTop: '1rem', background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)', borderRadius: 10, padding: '0.85rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ color: '#00ff88', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.1rem' }}>{selected.course.price}</div>
                    <div style={{ color: '#64748b', fontSize: '0.78rem' }}>after free 7-day trial</div>
                  </div>
                  <div style={{ color: '#475569', fontSize: '0.8rem', textDecoration: 'line-through' }}>{selected.course.originalPrice}</div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={finish} style={{ background: '#00ff88', color: '#080c14', border: 'none', padding: '1rem 2.5rem', borderRadius: 100, fontFamily: 'inherit', fontWeight: 700, fontSize: '1.05rem', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.target.style.transform = 'scale(1.03)'; e.target.style.boxShadow = '0 0 30px rgba(0,255,136,0.35)' }}
                onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = 'none' }}>
                Create Free Account →
              </button>
              <NavLink to="/login" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#64748b', textDecoration: 'none', fontSize: '0.9rem', padding: '1rem 1.5rem', border: '1px solid #1e293b', borderRadius: 100, transition: 'border-color 0.2s, color 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#334155'; e.currentTarget.style.color = '#94a3b8' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e293b'; e.currentTarget.style.color = '#64748b' }}>
                I already have an account
              </NavLink>
            </div>
            <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }`}</style>
          </div>
        )}

        {/* Navigation buttons (steps 0–2) */}
        {step < 3 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid #1e293b' }}>
            {step > 0 ? (
              <button onClick={() => setStep(s => s - 1)} style={{ background: 'transparent', border: '1px solid #1e293b', color: '#94a3b8', padding: '0.75rem 1.5rem', borderRadius: 100, fontFamily: 'inherit', fontSize: '0.9rem', cursor: 'pointer', transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#334155'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}>
                ← Back
              </button>
            ) : <div />}
            <button onClick={next} disabled={!canNext()}
              style={{ background: canNext() ? '#00ff88' : '#0f172a', color: canNext() ? '#080c14' : '#334155', border: `1px solid ${canNext() ? '#00ff88' : '#1e293b'}`, padding: '0.75rem 2rem', borderRadius: 100, fontFamily: 'inherit', fontWeight: 700, fontSize: '0.95rem', cursor: canNext() ? 'pointer' : 'not-allowed', transition: 'all 0.2s' }}>
              {step === 2 ? 'See my plan →' : 'Continue →'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
