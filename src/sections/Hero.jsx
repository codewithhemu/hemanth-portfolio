import React, { useRef, useState } from 'react'
import { ArrowRight, FileText, Github, Linkedin, Mail, MapPin, Upload } from 'lucide-react'
import BentoCard from '../components/BentoCard'
import RadialProgress from '../components/RadialProgress'

/* ── Profile Photo Card ─────────────────────────────────── */
function ProfileCard() {
  const [photoSrc, setPhotoSrc] = useState('/profile.jpg')
  const [photoError, setPhotoError] = useState(false)
  const [hovering, setHovering] = useState(false)
  const fileRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoSrc(URL.createObjectURL(file))
    setPhotoError(false)
  }

  return (
    <BentoCard style={{ padding: '1.75rem' }}>
      {/* Card body — centred column */}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>

        {/* ── Circular photo ring ── */}
        <div
          onClick={() => fileRef.current?.click()}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          style={{
            /* gradient ring border */
            padding: '4px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #38BDF8, #6366F1, #F59E0B)',
            boxShadow: '0 0 40px rgba(99,102,241,0.35), 0 0 80px rgba(56,189,248,0.1)',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          {/* Fixed-size circular mask */}
          <div style={{
            width: '208px',
            height: '208px',
            borderRadius: '50%',
            overflow: 'hidden',
            background: '#0F172A',
            position: 'relative',
          }}>
            {!photoError ? (
              <img
                src={photoSrc}
                alt="Hemanth Gowda S B"
                onError={() => setPhotoError(true)}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
            ) : (
              /* HG monogram fallback */
              <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #1e1b4b, #172554)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 800, fontSize: '3.5rem', background: 'linear-gradient(135deg, #6366F1, #38BDF8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  HG
                </span>
              </div>
            )}

            {/* Hover upload overlay — clipped to circle */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'rgba(9,13,22,0.72)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
              opacity: hovering ? 1 : 0,
              transition: 'opacity 0.22s ease',
              pointerEvents: 'none',
            }}>
              <Upload size={20} style={{ color: '#6366F1' }} />
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#A5B4FC', textAlign: 'center', lineHeight: 1.4 }}>
                Upload /<br />Preview Photo
              </span>
            </div>
          </div>
        </div>

        {/* ── Location pill — below the circle ── */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '5px 14px', borderRadius: '9999px',
          background: 'rgba(15,23,42,0.9)',
          border: '1px solid rgba(100,116,139,0.45)',
        }}>
          <MapPin size={11} style={{ color: '#38BDF8', flexShrink: 0 }} />
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#CBD5E1' }}>
            Shivamogga, Karnataka
          </span>
        </div>

      </div>

      {/* Hidden file input */}
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
    </BentoCard>
  )
}

/* ── CGPA Card ───────────────────────────────────────────── */
function CGPACard() {
  return (
    <BentoCard style={{ padding: '1.25rem' }}>
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <RadialProgress value={8.525} max={10} label="" sublabel="" compact />
        <div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#F59E0B', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '4px' }}>
            Academic Score
          </div>
          <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: '#F8FAFC', lineHeight: 1.1 }}>
            8.525 <span style={{ fontSize: '1rem', color: '#64748B' }}>/ 10</span>
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#94A3B8', marginTop: '4px' }}>
            B.E. Computer Science &amp; Engineering
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#475569', marginTop: '2px' }}>
            VTU · 2025–2029 · PES ITM Shivamogga
          </div>
        </div>
      </div>
    </BentoCard>
  )
}

/* ── Hero ────────────────────────────────────────────────── */
export default function Hero({ onResume }) {
  const socials = [
    { icon: <Github size={18} />, href: 'https://github.com/HemanthGowda', label: 'GitHub' },
    { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/hemanth-gowda-sb', label: 'LinkedIn' },
    { icon: <Mail size={18} />, href: 'mailto:hemanth51gowda@gmail.com', label: 'Email' },
  ]

  return (
    <section id="hero" style={{ minHeight: '100vh', paddingTop: '5.5rem', paddingBottom: '4rem' }} className="px-4 sm:px-6 lg:px-8">
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>

        {/* Section eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
          <div style={{ height: '1px', width: '48px', background: 'linear-gradient(to right, transparent, rgba(99,102,241,0.6))' }} />
          <span className="section-label">Portfolio · Hero</span>
          <div style={{ height: '1px', width: '48px', background: 'linear-gradient(to left, transparent, rgba(99,102,241,0.6))' }} />
        </div>

        {/* 12-col asymmetric grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

          {/* ── LEFT: Identity Card (7 cols) ─────────────────── */}
          <BentoCard className="lg:col-span-7" style={{ padding: '2.5rem', minHeight: '480px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ position: 'relative', zIndex: 10 }}>

              {/* Status pill */}
              <div className="status-pill" style={{ marginBottom: '1.75rem', width: 'fit-content' }}>
                <span style={{ position: 'relative', display: 'flex', width: '8px', height: '8px' }}>
                  <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#38BDF8', opacity: 0.75, animation: 'pulse 1.5s infinite' }} />
                  <span style={{ position: 'relative', display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#38BDF8' }} />
                </span>
                OPEN TO SWE &amp; WEB INTERNSHIPS
              </div>

              {/* Big name */}
              <h1 style={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(2.4rem, 6vw, 4.25rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                marginBottom: '0.75rem',
                background: 'linear-gradient(to right, #F8FAFC 0%, #BAE6FD 50%, #A5B4FC 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Hemanth<br />Gowda S B
              </h1>

              {/* Role */}
              <h2 style={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                color: '#38BDF8',
                marginBottom: '1.25rem',
                letterSpacing: '0.01em',
              }}>
                Computer Science &amp; Engineering Student&nbsp;
                <span style={{ color: '#475569' }}>|</span>&nbsp;
                Software &amp; Web Developer
              </h2>

              {/* Bio */}
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.95rem',
                color: '#CBD5E1',
                lineHeight: 1.75,
                maxWidth: '38rem',
                marginBottom: '2rem',
              }}>
                B.E. CSE undergraduate at{' '}
                <span style={{ color: '#A5B4FC', fontWeight: 500 }}>PES Institute of Technology and Management, Shivamogga</span>,
                building full-stack web platforms, database systems, and assistive hardware.
              </p>

              {/* CTA row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.75rem' }}>
                <a href="#projects" className="btn-primary" style={{ gap: '8px' }}>
                  Explore Interactive Projects <ArrowRight size={16} />
                </a>
                <button
                  onClick={onResume}
                  className="btn-glass"
                  style={{ gap: '8px' }}
                >
                  <FileText size={15} /> View Resume
                </button>
              </div>

              {/* Social icons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    title={s.label}
                    style={{
                      width: '38px', height: '38px', borderRadius: '0.6rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '1px solid rgba(99,102,241,0.3)',
                      background: 'rgba(99,102,241,0.08)',
                      color: '#818CF8',
                      transition: 'all 0.2s ease',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.2)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.6)'; e.currentTarget.style.color = '#fff' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.08)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'; e.currentTarget.style.color = '#818CF8' }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Decorative bottom-right corner mesh */}
            <div style={{
              position: 'absolute', bottom: 0, right: 0, width: '180px', height: '180px',
              opacity: 0.12, pointerEvents: 'none',
              backgroundImage: 'linear-gradient(rgba(99,102,241,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.6) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
              WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 72%)',
              maskImage: 'radial-gradient(circle at bottom right, black, transparent 72%)',
            }} />
          </BentoCard>

          {/* ── RIGHT COLUMN (5 cols): Photo + CGPA ─────────── */}
          <div className="lg:col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <ProfileCard />
            <CGPACard />
          </div>

        </div>
      </div>
    </section>
  )
}
