import { stats } from '../data/siteData'
import { useCountUp } from '../hooks/useCountUp'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

function StatCard({ stat, animate }) {
  const suffix = stat.value.replace(/[0-9,]/g, '')
  const count = useCountUp(stat.value, 2000, animate)

  return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div
        style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 800,
          color: '#00ff88',
          fontFamily: "'Space Grotesk', sans-serif",
          letterSpacing: '-2px',
        }}
      >
        {animate ? `${count.toLocaleString()}${suffix}` : stat.value}
      </div>
      <div
        style={{
          color: '#94a3b8',
          marginTop: '0.25rem',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          fontSize: '0.75rem',
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {stat.label}
      </div>
    </div>
  )
}

export default function Stats() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.3 })

  return (
    <section
      ref={ref}
      style={{ padding: '5rem 5%', background: '#0a0f1a' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          className="stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
          }}
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} animate={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
