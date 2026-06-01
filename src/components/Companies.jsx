import { companies } from '../data/siteData'

export default function Companies() {
  return (
    <div
      style={{
        borderTop: '1px solid #1e293b',
        borderBottom: '1px solid #1e293b',
        padding: '1.5rem 5%',
        background: '#0a0f1a',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p
          style={{
            color: '#475569',
            fontSize: '0.8rem',
            textAlign: 'center',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Our graduates work at
        </p>
        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {companies.map((company) => (
            <div key={company} className="company-tag">
              {company}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
