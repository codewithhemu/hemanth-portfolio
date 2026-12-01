import React, { useEffect, useRef } from 'react'
import { X, ExternalLink, Download, FileText } from 'lucide-react'

/* ── tiny resume-document sub-components ───────────────── */

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '1.5rem' }}>
      {/* Section heading with left accent bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
        <div style={{ width: '3px', height: '1rem', borderRadius: '2px', background: 'linear-gradient(to bottom, #6366F1, #38BDF8)', flexShrink: 0 }} />
        <h3 style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '0.75rem', color: '#1E293B', textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>
          {title}
        </h3>
      </div>
      <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '0.75rem' }}>
        {children}
      </div>
    </div>
  )
}

function Tag({ children }) {
  return (
    <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: '4px', background: '#EEF2FF', border: '1px solid #C7D2FE', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#4338CA', marginRight: '4px', marginBottom: '4px' }}>
      {children}
    </span>
  )
}

/* ── Main modal ─────────────────────────────────────────── */
export default function ResumeModal({ onClose }) {
  const scrollRef = useRef(null)

  /* Close on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  /* Trap body scroll while open */
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    /* Backdrop */
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, zIndex: 60,
        background: 'rgba(9,13,22,0.88)',
        backdropFilter: 'blur(10px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '1.25rem 1rem',
        overflowY: 'auto',
      }}
    >
      {/* Modal shell */}
      <div
        style={{
          width: '100%', maxWidth: '860px',
          display: 'flex', flexDirection: 'column',
          borderRadius: '1rem',
          border: '1px solid rgba(99,102,241,0.3)',
          background: '#0F172A',
          boxShadow: '0 0 80px rgba(99,102,241,0.2), 0 40px 80px rgba(0,0,0,0.6)',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* ── Sticky action bar ───────────────────────────── */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '0.75rem', flexWrap: 'wrap',
          padding: '12px 20px',
          background: 'rgba(15,23,42,0.98)',
          borderBottom: '1px solid rgba(99,102,241,0.2)',
          position: 'sticky', top: 0, zIndex: 10,
        }}>
          {/* Left — label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={15} style={{ color: '#6366F1' }} />
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem', color: '#818CF8', fontWeight: 600 }}>
              Hemanth_Gowda_SB_Resume.pdf
            </span>
          </div>

          {/* Right — actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {/* Open in new tab */}
            <button
              onClick={() => window.open('/resume.pdf', '_blank')}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '6px 14px', borderRadius: '0.5rem',
                border: '1px solid rgba(56,189,248,0.35)',
                background: 'rgba(56,189,248,0.08)',
                color: '#7DD3FC',
                fontFamily: '"JetBrains Mono", monospace', fontSize: '0.7rem',
                cursor: 'pointer', transition: 'all 0.18s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(56,189,248,0.18)'; e.currentTarget.style.borderColor = 'rgba(56,189,248,0.6)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(56,189,248,0.08)'; e.currentTarget.style.borderColor = 'rgba(56,189,248,0.35)' }}
            >
              <ExternalLink size={12} /> Open PDF
            </button>

            {/* Download */}
            <a
              href="/resume.pdf"
              download="Hemanth_Gowda_SB_Resume.pdf"
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '6px 14px', borderRadius: '0.5rem',
                border: '1px solid rgba(99,102,241,0.4)',
                background: 'rgba(99,102,241,0.12)',
                color: '#A5B4FC',
                fontFamily: '"JetBrains Mono", monospace', fontSize: '0.7rem',
                textDecoration: 'none', cursor: 'pointer', transition: 'all 0.18s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.22)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.7)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.12)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)' }}
            >
              <Download size={12} /> Download
            </a>

            {/* Close */}
            <button
              onClick={onClose}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '32px', height: '32px', borderRadius: '0.5rem',
                border: '1px solid rgba(100,116,139,0.3)',
                background: 'transparent', color: '#64748B',
                cursor: 'pointer', transition: 'all 0.18s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(248,113,113,0.5)'; e.currentTarget.style.color = '#F87171' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(100,116,139,0.3)'; e.currentTarget.style.color = '#64748B' }}
              title="Close (Esc)"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* ── Printable white resume document ─────────────── */}
        <div ref={scrollRef} style={{ padding: '2rem 1.5rem', overflowY: 'auto', background: '#0F172A' }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '0.75rem',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            boxShadow: '0 4px 40px rgba(0,0,0,0.4)',
            fontFamily: 'Inter, sans-serif',
            color: '#0F172A',
            maxWidth: '760px',
            margin: '0 auto',
          }}>

            {/* ── Header ───────────────────────────────────── */}
            <div style={{ textAlign: 'center', marginBottom: '1.5rem', paddingBottom: '1.25rem', borderBottom: '2px solid #EEF2FF' }}>
              <h1 style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 4vw, 2rem)', margin: '0 0 0.3rem', color: '#0F172A', letterSpacing: '-0.01em' }}>
                Hemanth Gowda S B
              </h1>
              <p style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 500, fontSize: '0.9rem', color: '#4338CA', margin: '0 0 0.75rem', letterSpacing: '0.02em' }}>
                Computer Science &amp; Engineering Student&nbsp;·&nbsp;Software Development &amp; Web Development
              </p>
              {/* Contact row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.4rem 1rem', fontSize: '0.75rem', color: '#475569', fontFamily: 'Inter, sans-serif' }}>
                {[
                  '📍 Sominakoppa, Shivamogga, Karnataka, India',
                  '📞 +91 9742751456',
                  '✉ hemanth51gowda@gmail.com',
                  '🔗 LinkedIn',
                  '🐙 GitHub',
                ].map((item) => (
                  <span key={item} style={{ whiteSpace: 'nowrap' }}>{item}</span>
                ))}
              </div>
            </div>

            {/* ── Summary ──────────────────────────────────── */}
            <Section title="Summary">
              <p style={{ fontSize: '0.82rem', lineHeight: 1.75, color: '#334155', margin: 0 }}>
                Computer Science and Engineering student at PES Institute of Technology and Management with a CGPA of 8.525/10.
                Interested in software development and web development, with hands-on experience building a live NGO community
                portal and academic mini-projects in library management and assistive hardware. Familiar with C, Java, Python,
                HTML, Git and GitHub, and currently learning Data Structures and Algorithms. Seeking software development or
                web development internship opportunities.
              </p>
            </Section>

            {/* ── Education ────────────────────────────────── */}
            <Section title="Education">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem' }}>
                <div>
                  <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#0F172A' }}>
                    B.E., Computer Science and Engineering
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '2px' }}>
                    PES Institute of Technology and Management, Shivamogga
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '2px' }}>
                    Visvesvaraya Technological University (VTU)
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748B', fontFamily: '"JetBrains Mono", monospace' }}>Sep 2025 – 2029 (Expected)</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '0.8rem', color: '#D97706', marginTop: '3px' }}>
                    CGPA: 8.525 / 10
                  </div>
                </div>
              </div>
            </Section>

            {/* ── Projects ─────────────────────────────────── */}
            <Section title="Projects">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                {/* Project 1 */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.3rem' }}>
                    <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '0.83rem', color: '#0F172A' }}>
                      NGO Community Portal
                    </span>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {['HTML', 'CSS', 'JavaScript', 'PythonAnywhere'].map(t => <Tag key={t}>{t}</Tag>)}
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', padding: '2px 8px', borderRadius: '4px', background: '#ECFDF5', border: '1px solid #6EE7B7', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#059669' }}>
                        ● Live
                      </span>
                    </div>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: '#475569', lineHeight: 1.7 }}>
                    <li>Web-based NGO portal connecting donors with community needs.</li>
                    <li>Includes donor registration/login, donation categories, tracking, and impact monitoring.</li>
                    <li>Deployed on PythonAnywhere.</li>
                  </ul>
                </div>

                {/* Project 2 */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.3rem' }}>
                    <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '0.83rem', color: '#0F172A' }}>
                      Library Management System
                    </span>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {['Java', 'MySQL', 'JDBC'].map(t => <Tag key={t}>{t}</Tag>)}
                    </div>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: '#475569', lineHeight: 1.7 }}>
                    <li>Library application to add, update, search, and manage book records.</li>
                    <li>Implemented book issue/return functions, student record management, and availability tracking.</li>
                  </ul>
                </div>

                {/* Project 3 */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.3rem' }}>
                    <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '0.83rem', color: '#0F172A' }}>
                      Smart Blind Stick
                    </span>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {['Arduino Uno', 'Ultrasonic Sensor', 'C'].map(t => <Tag key={t}>{t}</Tag>)}
                    </div>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: '#475569', lineHeight: 1.7 }}>
                    <li>Assistive hardware prototype detecting nearby obstacles via ultrasonic sensor.</li>
                    <li>Integrated audio (buzzer) and haptic (vibration motor) alerts for real-time feedback.</li>
                  </ul>
                </div>

              </div>
            </Section>

            {/* ── Technical Skills ─────────────────────────── */}
            <Section title="Technical Skills">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.78rem', color: '#334155' }}>
                {[
                  { label: 'Languages',   value: 'C, Java, Python' },
                  { label: 'Web',         value: 'HTML, CSS, JavaScript' },
                  { label: 'Database',    value: 'MySQL' },
                  { label: 'Core CS',     value: 'Data Structures and Algorithms (currently learning)' },
                  { label: 'Tools',       value: 'Visual Studio Code, Git, GitHub, PythonAnywhere' },
                  { label: 'Soft Skills', value: 'Problem-solving, Communication, Teamwork, Time Management' },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
                    <span style={{ fontWeight: 600, color: '#1E293B', minWidth: '90px', flexShrink: 0 }}>{label}:</span>
                    <span style={{ color: '#475569' }}>{value}</span>
                  </div>
                ))}
              </div>
            </Section>

            {/* ── Certifications & Languages ───────────────── */}
            <Section title="Certifications & Languages">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.78rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
                  <span style={{ fontWeight: 600, color: '#1E293B', minWidth: '90px', flexShrink: 0 }}>Certificate:</span>
                  <span style={{ color: '#475569' }}>Introduction to AI and Applications — Simplilearn</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
                  <span style={{ fontWeight: 600, color: '#1E293B', minWidth: '90px', flexShrink: 0 }}>Languages:</span>
                  <span style={{ color: '#475569' }}>English, Kannada, Hindi</span>
                </div>
              </div>
            </Section>

          </div>
        </div>
      </div>
    </div>
  )
}
