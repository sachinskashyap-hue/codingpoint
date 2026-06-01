import { useState } from 'react'
import { courses, courseCategories } from '../data/siteData'

function CourseCard({ course }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="course-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#0f172a',
        border: `1px solid ${hovered ? course.color + '40' : '#1e293b'}`,
        borderRadius: 16,
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.3s ease',
      }}
    >
      {/* Corner glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 100,
          height: 100,
          background: `radial-gradient(circle at top right, ${course.color}15 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Header row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '1rem',
        }}
      >
        <div style={{ fontSize: '2rem' }}>{course.icon}</div>
        <div
          style={{
            background: `${course.color}15`,
            color: course.color,
            fontSize: '0.7rem',
            fontWeight: 700,
            padding: '0.25rem 0.6rem',
            borderRadius: 6,
            letterSpacing: '0.05em',
          }}
        >
          {course.tag}
        </div>
      </div>

      {/* Title */}
      <h3
        style={{
          color: '#fff',
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: '1.05rem',
          marginBottom: '0.5rem',
        }}
      >
        {course.title}
      </h3>

      {/* Meta info */}
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '1.25rem',
        }}
      >
        <span style={{ color: '#64748b', fontSize: '0.8rem' }}>
          ⏱ {course.duration}
        </span>
        <span style={{ color: '#64748b', fontSize: '0.8rem' }}>
          📈 {course.level}
        </span>
      </div>

      {/* Footer row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ color: '#475569', fontSize: '0.8rem' }}>
          {course.enrolled} enrolled
        </span>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: course.color,
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 600,
            fontFamily: 'inherit',
            padding: 0,
          }}
        >
          Learn more →
        </button>
      </div>
    </div>
  )
}

export default function Courses() {
  const [activeTab, setActiveTab] = useState('all')

  const filtered =
    activeTab === 'all'
      ? courses
      : courses.filter((c) => c.category === activeTab)

  return (
    <section style={{ padding: '6rem 5%', background: '#080c14' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label">Curriculum</p>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              color: '#fff',
              marginBottom: '1rem',
            }}
          >
            Courses Built for the Industry
          </h2>
          <p
            style={{
              color: '#64748b',
              maxWidth: 500,
              margin: '0 auto 2rem',
              lineHeight: 1.7,
            }}
          >
            Hands-on, project-driven programs designed with top recruiters to
            ensure you're job-ready from day one.
          </p>

          {/* Filter tabs */}
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {courseCategories.map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Courses grid */}
        <div
          className="courses-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {filtered.map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>
      </div>
    </section>
  )
}
