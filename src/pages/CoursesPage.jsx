import { useState } from 'react'
import { courses, courseCategories } from '../data/siteData'

function CourseCard({ course, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(course)}
      style={{
        background: '#0f172a',
        border: `1px solid ${hovered ? course.color + '55' : '#1e293b'}`,
        borderRadius: 16,
        padding: '1.75rem',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.3s ease',
        boxShadow: hovered ? `0 20px 40px rgba(0,0,0,0.4)` : 'none',
      }}
    >
      <div style={{ position: 'absolute', top: 0, right: 0, width: 120, height: 120, background: `radial-gradient(circle at top right, ${course.color}18 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <span style={{ fontSize: '2.25rem' }}>{course.icon}</span>
        <span style={{ background: `${course.color}18`, color: course.color, fontSize: '0.7rem', fontWeight: 700, padding: '0.25rem 0.65rem', borderRadius: 6, letterSpacing: '0.05em' }}>{course.tag}</span>
      </div>
      <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{course.title}</h3>
      <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>{course.description.slice(0, 90)}…</p>
      {/* Instructor */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: `linear-gradient(135deg, ${course.color}, #0ea5e9)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700, color: '#080c14', flexShrink: 0 }}>{course.instructor.avatar}</div>
        <div>
          <div style={{ color: '#cbd5e1', fontSize: '0.78rem', fontWeight: 600 }}>{course.instructor.name}</div>
          <div style={{ color: '#475569', fontSize: '0.72rem' }}>{course.instructor.role}</div>
        </div>
      </div>
      {/* Rating row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <span style={{ color: '#f59e0b', fontSize: '0.85rem' }}>★</span>
        <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>{course.rating}</span>
        <span style={{ color: '#475569', fontSize: '0.8rem' }}>({course.reviews.toLocaleString()})</span>
        <span style={{ color: '#334155', marginLeft: 'auto', fontSize: '0.78rem' }}>{course.enrolled} enrolled</span>
      </div>
      {/* Meta */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
        <span style={{ color: '#64748b', fontSize: '0.78rem' }}>⏱ {course.duration}</span>
        <span style={{ color: '#64748b', fontSize: '0.78rem' }}>📈 {course.level}</span>
      </div>
      {/* Price + CTA */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid #1e293b' }}>
        <div>
          <span style={{ color: '#fff', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.1rem' }}>{course.price}</span>
          <span style={{ color: '#475569', fontSize: '0.8rem', textDecoration: 'line-through', marginLeft: '0.5rem' }}>{course.originalPrice}</span>
        </div>
        <button style={{ background: hovered ? course.color : 'transparent', color: hovered ? '#080c14' : course.color, border: `1px solid ${course.color}`, padding: '0.4rem 1rem', borderRadius: 100, fontSize: '0.82rem', fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', transition: 'all 0.2s' }}>
          View Details
        </button>
      </div>
    </div>
  )
}

function CourseModal({ course, onClose }) {
  const [openModule, setOpenModule] = useState(null)
  if (!course) return null
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backdropFilter: 'blur(6px)' }}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 20, width: '100%', maxWidth: 760, maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ background: `linear-gradient(135deg, ${course.color}18, #0f172a)`, padding: '2rem', borderBottom: '1px solid #1e293b', borderRadius: '20px 20px 0 0' }}>
          <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: '#1e293b', border: 'none', color: '#94a3b8', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '3rem' }}>{course.icon}</span>
            <div>
              <span style={{ background: `${course.color}20`, color: course.color, fontSize: '0.72rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: 6, letterSpacing: '0.05em' }}>{course.tag}</span>
              <h2 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', marginTop: '0.5rem', marginBottom: '0.5rem' }}>{course.title}</h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6 }}>{course.description}</p>
            </div>
          </div>
          {/* Quick stats */}
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
            {[{ icon: '⏱', val: course.duration }, { icon: '📈', val: course.level }, { icon: '⭐', val: `${course.rating} (${course.reviews.toLocaleString()} reviews)` }, { icon: '👥', val: `${course.enrolled} enrolled` }].map(s => (
              <div key={s.val} style={{ color: '#94a3b8', fontSize: '0.83rem' }}><span style={{ marginRight: '0.3rem' }}>{s.icon}</span>{s.val}</div>
            ))}
          </div>
        </div>

        <div style={{ padding: '2rem' }}>
          {/* Highlights */}
          <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', marginBottom: '1rem' }}>✅ What You'll Get</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '2rem' }}>
            {course.highlights.map(h => (
              <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#cbd5e1', fontSize: '0.875rem' }}>
                <span style={{ color: course.color, flexShrink: 0 }}>→</span>{h}
              </div>
            ))}
          </div>

          {/* Tools */}
          <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', marginBottom: '0.75rem' }}>🛠 Tools & Technologies</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
            {course.tools.map(t => (
              <span key={t} style={{ background: '#1e293b', color: '#94a3b8', padding: '0.3rem 0.8rem', borderRadius: 100, fontSize: '0.8rem' }}>{t}</span>
            ))}
          </div>

          {/* Syllabus */}
          <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', marginBottom: '0.75rem' }}>📚 Course Syllabus</h3>
          <div style={{ marginBottom: '2rem' }}>
            {course.syllabus.map((mod, i) => (
              <div key={i} style={{ border: '1px solid #1e293b', borderRadius: 10, marginBottom: '0.5rem', overflow: 'hidden' }}>
                <button onClick={() => setOpenModule(openModule === i ? null : i)} style={{ width: '100%', background: openModule === i ? '#1e293b' : 'transparent', border: 'none', padding: '0.9rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', color: '#e2e8f0', fontFamily: 'inherit', fontSize: '0.88rem', fontWeight: 600, textAlign: 'left' }}>
                  <span>{mod.week}</span>
                  <span style={{ color: course.color, transition: 'transform 0.2s', transform: openModule === i ? 'rotate(180deg)' : 'none', display: 'inline-block' }}>▼</span>
                </button>
                {openModule === i && (
                  <div style={{ padding: '0.5rem 1rem 1rem', background: '#0a0f1a' }}>
                    {mod.topics.map(t => (
                      <div key={t} style={{ color: '#94a3b8', fontSize: '0.85rem', padding: '0.35rem 0', borderBottom: '1px solid #1e293b22', display: 'flex', gap: '0.5rem' }}>
                        <span style={{ color: course.color, flexShrink: 0 }}>•</span>{t}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Prerequisites */}
          <h3 style={{ color: '#fff', fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', marginBottom: '0.75rem' }}>📋 Prerequisites</h3>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem' }}>
            {course.prerequisites.map(p => <li key={p} style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '0.3rem' }}>{p}</li>)}
          </ul>

          {/* Instructor */}
          <div style={{ background: '#0a0f1a', border: '1px solid #1e293b', borderRadius: 12, padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: `linear-gradient(135deg, ${course.color}, #0ea5e9)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', color: '#080c14', flexShrink: 0 }}>{course.instructor.avatar}</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 600 }}>{course.instructor.name}</div>
              <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{course.instructor.role}</div>
            </div>
          </div>

          {/* Enroll CTA */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div>
              <span style={{ color: '#fff', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem' }}>{course.price}</span>
              <span style={{ color: '#475569', textDecoration: 'line-through', marginLeft: '0.75rem', fontSize: '1rem' }}>{course.originalPrice}</span>
            </div>
            <button className="btn-primary" style={{ marginLeft: 'auto' }}>Enroll Now →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CoursesPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [selectedCourse, setSelectedCourse] = useState(null)

  const filtered = activeTab === 'all' ? courses : courses.filter(c => c.category === activeTab)

  return (
    <>
      <div style={{ minHeight: '100vh', background: '#080c14', paddingTop: '6rem' }}>
        {/* Page hero */}
        <div style={{ padding: '3rem 5% 2rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(0,255,136,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <p className="section-label">Our Curriculum</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', marginBottom: '1rem' }}>All Courses</h1>
          <p style={{ color: '#64748b', maxWidth: 520, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Explore our full library of industry-aligned programs. Click any course to see the full syllabus, instructor, and pricing.
          </p>
          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {courseCategories.map(tab => (
              <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 5% 6rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {filtered.map(course => (
              <CourseCard key={course.title} course={course} onClick={setSelectedCourse} />
            ))}
          </div>
        </div>
      </div>

      {selectedCourse && <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />}
    </>
  )
}
