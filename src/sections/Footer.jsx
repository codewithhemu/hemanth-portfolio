import React from 'react'
import { Github, Linkedin, Mail, Terminal } from 'lucide-react'

export default function Footer({ onTerminal }) {
  const links = [
    { icon: <Github size={18} />, href: 'https://github.com/HemanthGowda', hover: '#E2E8F0' },
    { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/hemanth-gowda-sb', hover: '#93C5FD' },
    { icon: <Mail size={18} />, href: 'mailto:hemanth51gowda@gmail.com', hover: '#38BDF8' },
  ]

  return (
    <footer style={{ borderTop: '1px solid rgba(99,102,241,0.12)', padding: '2.5rem 1.5rem' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.08em', marginBottom: '4px', display: 'flex', gap: '4px' }}>
              <span style={{ color: '#38BDF8' }}>HEMANTH</span>
              <span style={{ color: '#475569' }}>.SB</span>
              <span style={{ color: '#475569', margin: '0 2px' }}>//</span>
              <span style={{ color: '#6366F1' }}>DEV</span>
            </div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#374151' }}>
              Designed &amp; Engineered by Hemanth Gowda S B · 2026
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            {links.map((item, i) => (
              <a key={i} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                style={{ color: '#374151', textDecoration: 'none', transition: 'color 0.2s', display: 'flex' }}
                onMouseEnter={e => (e.currentTarget.style.color = item.hover)} onMouseLeave={e => (e.currentTarget.style.color = '#374151')}>
                {item.icon}
              </a>
            ))}
            <button onClick={onTerminal} title="Open Terminal" style={{ background: 'transparent', border: 'none', color: '#374151', cursor: 'pointer', display: 'flex', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#818CF8')} onMouseLeave={e => (e.currentTarget.style.color = '#374151')}>
              <Terminal size={18} />
            </button>
          </div>

          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#1F2937' }}>
            Built with React · Tailwind CSS · Vite
          </div>
        </div>

        <div style={{ marginTop: '2rem', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)' }} />
      </div>
    </footer>
  )
}
