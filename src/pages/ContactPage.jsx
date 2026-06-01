import { useState } from 'react'

const contactMethods = [
  { icon: '📧', title: 'Email Us', value: 'hello@codingpoint.in',      sub: 'We reply within 4 hours',         color: '#00ff88' },
  { icon: '📱', title: 'WhatsApp', value: '+91 98765 43210',            sub: 'Mon–Sat, 9 AM – 8 PM IST',        color: '#25D366' },
  { icon: '☎️', title: 'Call Us',  value: '1800-123-4567 (Toll Free)',  sub: 'Mon–Fri, 9 AM – 6 PM IST',        color: '#0ea5e9' },
  { icon: '🏢', title: 'Office',   value: '12th Floor, Cyber Hub, Gurugram, HR 122002', sub: 'Walk-ins welcome on weekdays', color: '#7c3aed' },
]

const faqs = [
  { q: 'Can I try a course before enrolling?',           a: 'Yes! Every course includes a free 7-day trial with full access — no credit card required.' },
  { q: 'Do you offer EMI / payment plans?',              a: 'Absolutely. We offer 0% EMI up to 12 months via major credit & debit cards and NBFC partners.' },
  { q: 'What is the placement guarantee exactly?',       a: 'If you complete all assignments, attend placement sessions, and are not placed within 6 months of completion, you get a 100% refund.' },
  { q: 'Are the classes live or recorded?',              a: 'Both! Live sessions are held twice a week and all recordings are available within 24 hours for lifetime access.' },
  { q: 'Can I switch courses after enrolling?',          a: 'Yes, within the first 14 days you can switch to any other course of equal or lesser value at no extra cost.' },
  { q: 'Do you provide a certificate upon completion?',  a: 'Yes — a verifiable digital certificate is issued. It can be added to LinkedIn and is recognised by 200+ companies.' },
]

const offices = [
  { city: 'Gurugram (HQ)', address: '12th Floor, DLF Cyber Hub, Sector 24, Gurugram, HR 122002', phone: '+91 98765 43210' },
  { city: 'Bengaluru',     address: '4th Floor, Prestige Tech Park, Sarjapur Road, Bengaluru, KA 560103', phone: '+91 80123 45678' },
  { city: 'Hyderabad',     address: '8th Floor, Raheja Mindspace, Madhapur, Hyderabad, TS 500081', phone: '+91 40987 65432' },
  { city: 'Mumbai',        address: '5th Floor, Mindspace IT Park, Malad (West), Mumbai, MH 400064', phone: '+91 22456 78901' },
]

function FormField({ label, name, type = 'text', placeholder, value, onChange, error, multiline }) {
  const baseStyle = {
    width: '100%', background: '#0f172a', border: `1px solid ${error ? '#ef4444' : '#1e293b'}`,
    borderRadius: 10, padding: '0.85rem 1rem', color: '#e2e8f0', fontSize: '0.95rem',
    fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s',
    boxSizing: 'border-box', resize: multiline ? 'vertical' : undefined,
  }
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem' }}>{label}</label>
      {multiline
        ? <textarea name={name} placeholder={placeholder} value={value} onChange={onChange} rows={5}
            style={baseStyle}
            onFocus={e => e.target.style.borderColor = '#00ff88'}
            onBlur={e => e.target.style.borderColor = error ? '#ef4444' : '#1e293b'} />
        : <input name={name} type={type} placeholder={placeholder} value={value} onChange={onChange}
            style={baseStyle}
            onFocus={e => e.target.style.borderColor = '#00ff88'}
            onBlur={e => e.target.style.borderColor = error ? '#ef4444' : '#1e293b'} />
      }
      {error && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.3rem' }}>{error}</p>}
    </div>
  )
}

export default function ContactPage() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', subject: '', message: '', type: 'General Enquiry' })
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handle = e => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))
    setErrors(p => ({ ...p, [e.target.name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name    = 'Please enter your name'
    if (!form.email.includes('@')) e.email  = 'Enter a valid email address'
    if (!form.subject.trim())     e.subject = 'Please enter a subject'
    if (!form.message.trim())     e.message = 'Please enter your message'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1600)
  }

  const enquiryTypes = ['General Enquiry', 'Course Information', 'Placement Support', 'Corporate Training', 'Technical Support', 'Billing & Payments']

  return (
    <div style={{ minHeight: '100vh', background: '#080c14', paddingTop: '5rem' }}>

      {/* ── Hero ── */}
      <div style={{ padding: '4rem 5% 3rem', background: '#0a0f1a', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, rgba(0,255,136,0.06) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <p className="section-label">Get In Touch</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', color: '#fff', marginBottom: '1rem' }}>
            We're Here to <span style={{ color: '#00ff88' }}>Help You</span>
          </h1>
          <p style={{ color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.75, fontSize: '1rem' }}>
            Whether you have a question about courses, placements, pricing, or anything else — our team is ready to answer all your questions.
          </p>
        </div>
      </div>

      {/* ── Contact Method Cards ── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3.5rem 5% 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '1.25rem', marginBottom: '4rem' }}>
          {contactMethods.map(m => (
            <div key={m.title} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '1.75rem', transition: 'transform 0.25s, border-color 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = m.color + '44' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)';    e.currentTarget.style.borderColor = '#1e293b' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: m.color + '15', border: `1px solid ${m.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '1rem' }}>{m.icon}</div>
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.4rem' }}>{m.title}</h3>
              <p style={{ color: m.color, fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem', wordBreak: 'break-word' }}>{m.value}</p>
              <p style={{ color: '#475569', fontSize: '0.78rem' }}>{m.sub}</p>
            </div>
          ))}
        </div>

        {/* ── Main Content: Form + Sidebar ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '3rem', marginBottom: '5rem', alignItems: 'start' }} className="contact-main-grid">

          {/* Contact Form */}
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 20, padding: '2.5rem' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: '1.25rem' }}>✅</div>
                <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', marginBottom: '0.75rem' }}>Message Sent!</h2>
                <p style={{ color: '#64748b', lineHeight: 1.7, marginBottom: '2rem' }}>
                  Thanks <strong style={{ color: '#e2e8f0' }}>{form.name}</strong>! We've received your message and will get back to you at <strong style={{ color: '#00ff88' }}>{form.email}</strong> within 4 hours.
                </p>
                <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '', type: 'General Enquiry' }) }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.4rem' }}>Send us a message</h2>
                <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '2rem' }}>Fill out the form below and we'll get back to you within 4 business hours.</p>

                {/* Enquiry type pills */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.65rem' }}>Enquiry type</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {enquiryTypes.map(t => (
                      <button key={t} type="button" onClick={() => setForm(p => ({ ...p, type: t }))}
                        style={{ background: form.type === t ? 'rgba(0,255,136,0.1)' : 'transparent', border: `1px solid ${form.type === t ? '#00ff88' : '#1e293b'}`, color: form.type === t ? '#00ff88' : '#64748b', padding: '0.35rem 0.85rem', borderRadius: 100, fontSize: '0.78rem', fontWeight: form.type === t ? 600 : 400, fontFamily: 'inherit', cursor: 'pointer', transition: 'all 0.18s' }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 0.75rem' }}>
                    <FormField label="Full name *"    name="name"  placeholder="Arjun Sharma"     value={form.name}  onChange={handle} error={errors.name} />
                    <FormField label="Email address *" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} error={errors.email} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 0.75rem' }}>
                    <FormField label="Phone (optional)" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handle} error={errors.phone} />
                    <FormField label="Subject *" name="subject" placeholder="e.g. Course fee details" value={form.subject} onChange={handle} error={errors.subject} />
                  </div>
                  <FormField label="Message *" name="message" placeholder="Tell us how we can help you..." value={form.message} onChange={handle} error={errors.message} multiline />

                  <button type="submit" disabled={loading} style={{ width: '100%', background: loading ? '#00cc6e' : '#00ff88', color: '#080c14', border: 'none', padding: '0.95rem', borderRadius: 10, fontFamily: 'inherit', fontWeight: 700, fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    {loading ? (<><Spinner />Sending…</>) : 'Send Message →'}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Response time card */}
            <div style={{ background: 'linear-gradient(135deg, rgba(0,255,136,0.06), rgba(14,165,233,0.06))', border: '1px solid rgba(0,255,136,0.2)', borderRadius: 16, padding: '1.75rem' }}>
              <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>⚡</div>
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '0.5rem' }}>Lightning Fast Support</h3>
              <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.6 }}>Our average first-response time is <strong style={{ color: '#00ff88' }}>under 2 hours</strong> during business days. We also have 24/7 community support on Discord.</p>
            </div>

            {/* Counsellor card */}
            <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '1.75rem' }}>
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '0.5rem', fontSize: '1rem' }}>📞 Talk to a Counsellor</h3>
              <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>Prefer to speak with someone? Book a free 30-minute call with our career counsellors.</p>
              <button style={{ width: '100%', background: 'transparent', border: '1px solid #00ff88', color: '#00ff88', padding: '0.7rem', borderRadius: 10, fontFamily: 'inherit', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.target.style.background = '#00ff88'; e.target.style.color = '#080c14' }}
                onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#00ff88' }}>
                Book a Free Call
              </button>
            </div>

            {/* Social links */}
            <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '1.75rem' }}>
              <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>🌐 Find us online</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {[
                  { icon: '💼', name: 'LinkedIn', handle: '/company/codingpoint' },
                  { icon: '🐦', name: 'Twitter',  handle: '@codingpoint_in' },
                  { icon: '📸', name: 'Instagram', handle: '@codingpoint.in' },
                  { icon: '▶️', name: 'YouTube',   handle: 'CodingPoint India' },
                ].map(s => (
                  <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.1rem', width: 24, textAlign: 'center' }}>{s.icon}</span>
                    <div>
                      <div style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: 500 }}>{s.name}</div>
                      <div style={{ color: '#475569', fontSize: '0.78rem' }}>{s.handle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Office Locations ── */}
        <div style={{ marginBottom: '5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <p className="section-label">Our Offices</p>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2rem)', color: '#fff' }}>Find Us Across India</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.25rem' }}>
            {offices.map((o, i) => (
              <div key={o.city} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: '1.75rem', transition: 'border-color 0.25s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#334155'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: i === 0 ? '#00ff88' : '#334155' }} />
                  <span style={{ color: i === 0 ? '#00ff88' : '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '0.95rem' }}>
                    {o.city}{i === 0 ? ' · HQ' : ''}
                  </span>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '0.6rem' }}>📍 {o.address}</p>
                <p style={{ color: '#475569', fontSize: '0.82rem' }}>📞 {o.phone}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── FAQ ── */}
        <div style={{ marginBottom: '5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <p className="section-label">FAQ</p>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2rem)', color: '#fff' }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ background: '#0f172a', border: `1px solid ${openFaq === i ? '#334155' : '#1e293b'}`, borderRadius: 14, overflow: 'hidden', transition: 'border-color 0.2s' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: '100%', background: 'none', border: 'none', padding: '1.1rem 1.35rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left' }}>
                  <span style={{ color: '#e2e8f0', fontSize: '0.925rem', fontWeight: 600, fontFamily: 'inherit', paddingRight: '1rem' }}>{faq.q}</span>
                  <span style={{ color: '#00ff88', fontSize: '1rem', flexShrink: 0, transition: 'transform 0.25s', display: 'inline-block', transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 1.35rem 1.1rem' }}>
                    <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.7 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div style={{ textAlign: 'center', padding: '4rem 0', borderTop: '1px solid #1e293b' }}>
          <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: '1rem' }}>
            Still have questions?
          </h2>
          <p style={{ color: '#64748b', marginBottom: '2rem', lineHeight: 1.7 }}>Join our live Q&A sessions every Saturday at 11 AM IST — absolutely free.</p>
          <button className="btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2.25rem' }}>Register for Free Q&amp;A</button>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-main-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .contact-main-grid > div:first-child { padding: 1.5rem !important; }
        }
      `}</style>
    </div>
  )
}

function Spinner() {
  return (
    <>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{ width: 16, height: 16, border: '2px solid rgba(8,12,20,0.3)', borderTop: '2px solid #080c14', borderRadius: '50%', animation: 'spin 0.6s linear infinite', flexShrink: 0 }} />
    </>
  )
}
