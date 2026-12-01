import React, { useState, useEffect } from 'react'
import { Terminal, Sun, Moon, Menu, X, FileText } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Blueprint', href: '#hero' },
  { label: 'Projects',  href: '#projects' },
  { label: 'Simulators', href: '#simulators' },
  { label: 'Stack',     href: '#stack' },
  { label: 'Contact',   href: '#contact' },
]

const C = {
  accent:  '#6366F1',
  cyan:    '#38BDF8',
  muted:   '#64748B',
  text:    '#CBD5E1',
}

export default function Navbar({ darkMode, toggleDark, onTerminal, onResume }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const linkBase = { fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: C.text, textDecoration: 'none', transition: 'color 0.2s ease' }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'glass-nav' : ''}`}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

          {/* Logo */}
          <a href="#hero" style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.08em', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: C.cyan }}>HEMANTH</span>
            <span style={{ color: C.muted }}>.SB</span>
            <span style={{ color: C.muted, margin: '0 4px' }}>//</span>
            <span style={{ color: C.accent }}>DEV</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex" style={{ gap: '1.75rem' }}>
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} style={linkBase}
                onMouseEnter={e => (e.target.style.color = C.cyan)}
                onMouseLeave={e => (e.target.style.color = C.text)}>
                {l.label}
              </a>
            ))}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {/* View Resume button */}
            <button
              onClick={onResume}
              className="hidden sm:flex"
              style={{ alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '0.5rem', border: '1px solid rgba(56,189,248,0.35)', background: 'rgba(56,189,248,0.07)', color: '#7DD3FC', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem', cursor: 'pointer', transition: 'all 0.2s', display: 'flex' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(56,189,248,0.16)'; e.currentTarget.style.borderColor = 'rgba(56,189,248,0.65)'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(56,189,248,0.07)'; e.currentTarget.style.borderColor = 'rgba(56,189,248,0.35)'; e.currentTarget.style.color = '#7DD3FC' }}
              title="View Resume"
            >
              <FileText size={13} /> Resume
            </button>

            {/* Terminal button */}
            <button
              onClick={onTerminal}
              className="hidden sm:flex"
              style={{ alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '0.5rem', border: '1px solid rgba(99,102,241,0.35)', background: 'rgba(99,102,241,0.08)', color: '#818CF8', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem', cursor: 'pointer', transition: 'all 0.2s', display: 'flex' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.18)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.6)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.08)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)' }}
              title="Open Terminal (Ctrl+K)"
            >
              <Terminal size={13} /> Terminal <span style={{ opacity: 0.45, marginLeft: '2px' }}>⌘K</span>
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleDark}
              style={{ padding: '8px', borderRadius: '0.5rem', border: '1px solid rgba(100,116,139,0.3)', background: 'transparent', color: C.muted, cursor: 'pointer', display: 'flex', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'; e.currentTarget.style.color = '#818CF8' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(100,116,139,0.3)'; e.currentTarget.style.color = C.muted }}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Mobile hamburger */}
            <button className="md:hidden" style={{ padding: '8px', background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer' }} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-nav" style={{ borderTop: '1px solid rgba(99,102,241,0.12)', padding: '1rem 1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setMobileOpen(false)} style={{ ...linkBase, padding: '4px 0' }}>
                {l.label}
              </a>
            ))}
            <button onClick={() => { onTerminal(); setMobileOpen(false) }} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: '#818CF8', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', cursor: 'pointer', padding: '4px 0' }}>
              <Terminal size={13} /> Open Terminal
            </button>
            <button onClick={() => { onResume(); setMobileOpen(false) }} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: '#7DD3FC', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', cursor: 'pointer', padding: '4px 0' }}>
              <FileText size={13} /> View Resume
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
