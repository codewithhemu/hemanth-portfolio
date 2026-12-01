import React, { useState } from 'react'
import { ExternalLink, Github, ChevronRight, BookOpen, Search } from 'lucide-react'
import BentoCard from '../components/BentoCard'

/* ── Shared palette ─────────────────────────────────────── */
const I = '#6366F1'   // indigo
const C = '#38BDF8'   // cyan
const simBg   = 'rgba(5,8,16,0.5)'
const simBorder = 'rgba(99,102,241,0.2)'

/* ─── NGO Portal Simulator ─────────────────────────────── */
function NGOSimulator() {
  const categories = ['Food', 'Education', 'Essentials']
  const [active, setActive] = useState('Food')
  const [contributions, setContributions] = useState({ Food: 42, Education: 61, Essentials: 28 })
  const [donated, setDonated] = useState({ Food: false, Education: false, Essentials: false })
  const icons = { Food: '🍱', Education: '📚', Essentials: '🧴' }

  const contribute = () => {
    if (donated[active]) return
    setContributions((c) => ({ ...c, [active]: Math.min(c[active] + Math.floor(Math.random() * 15) + 5, 100) }))
    setDonated((d) => ({ ...d, [active]: true }))
    setTimeout(() => setDonated((d) => ({ ...d, [active]: false })), 2000)
  }

  return (
    <div style={{ background: simBg, borderRadius: '0.75rem', padding: '1rem', border: `1px solid ${simBorder}` }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: C, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        ▸ Donation Impact Preview
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {categories.map((cat) => (
          <button key={cat} onClick={() => setActive(cat)} style={{ padding: '5px 11px', borderRadius: '0.4rem', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', cursor: 'pointer', border: `1px solid ${active === cat ? 'rgba(99,102,241,0.6)' : 'rgba(100,116,139,0.3)'}`, background: active === cat ? 'rgba(99,102,241,0.18)' : 'transparent', color: active === cat ? '#A5B4FC' : '#64748B', transition: 'all 0.2s' }}>
            {icons[cat]} {cat}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {categories.map((cat) => (
          <div key={cat} style={{ opacity: cat !== active ? 0.35 : 1, transition: 'opacity 0.3s' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', marginBottom: '5px' }}>
              <span style={{ color: '#94A3B8' }}>{icons[cat]} {cat}</span>
              <span style={{ fontWeight: 700, color: cat === active ? C : '#475569' }}>{contributions[cat]}%</span>
            </div>
            <div style={{ height: '7px', background: '#1E293B', borderRadius: '9999px', overflow: 'hidden' }}>
              <div style={{ height: '100%', borderRadius: '9999px', width: `${contributions[cat]}%`, background: cat === active ? `linear-gradient(90deg, ${I}, ${C})` : 'rgba(99,102,241,0.25)', transition: 'width 0.7s ease' }} />
            </div>
          </div>
        ))}
      </div>
      <button onClick={contribute} style={{ marginTop: '0.9rem', width: '100%', padding: '7px', borderRadius: '0.45rem', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', fontWeight: 700, cursor: donated[active] ? 'default' : 'pointer', border: `1px solid ${donated[active] ? 'rgba(99,102,241,0.55)' : 'rgba(99,102,241,0.3)'}`, background: donated[active] ? 'rgba(99,102,241,0.25)' : 'rgba(99,102,241,0.1)', color: '#A5B4FC', transition: 'all 0.2s' }}>
        {donated[active] ? '✓ Impact Recorded! Thank you.' : `Simulate Donation → ${active}`}
      </button>
    </div>
  )
}

/* ─── Smart Blind Stick Simulator ───────────────────────── */
function BlindStickSimulator() {
  const [distance, setDistance] = useState(90)
  const isAlert    = distance < 50
  const isCritical = distance < 25

  const safeColor = C
  return (
    <div style={{ background: simBg, borderRadius: '0.75rem', padding: '1rem', border: `1px solid ${simBorder}` }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: C, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        ▸ Obstacle Proximity Simulator
      </div>
      {/* Sonar */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '112px', marginBottom: '1rem' }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{ position: 'absolute', width: `${i * 44}px`, height: `${i * 44}px`, borderRadius: '50%', border: `1px solid ${isAlert ? `rgba(239,68,68,${0.6 - i * 0.12})` : `rgba(56,189,248,${0.5 - i * 0.1})`}`, animation: `sonar ${isAlert ? (0.6 + i * 0.15) : (1.2 + i * 0.3)}s ease-out ${isAlert ? i * 0.15 : i * 0.3}s infinite` }} />
        ))}
        <div style={{ position: 'relative', zIndex: 10, width: '24px', height: '24px', borderRadius: '50%', border: `2px solid ${isAlert ? '#EF4444' : C}`, background: isAlert ? 'rgba(239,68,68,0.2)' : 'rgba(56,189,248,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: isAlert ? '#EF4444' : C }} />
        </div>
        <div style={{ position: 'absolute', top: 0, right: 0, fontFamily: '"JetBrains Mono", monospace' }}>
          <span style={{ fontWeight: 700, fontSize: '1.5rem', color: isCritical ? '#EF4444' : isAlert ? '#FCD34D' : C }}>{distance}</span>
          <span style={{ fontSize: '0.68rem', color: '#475569' }}> cm</span>
        </div>
      </div>
      {/* Slider */}
      <div style={{ marginBottom: '0.65rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.63rem', color: '#475569', marginBottom: '4px' }}>
          <span>10 cm (critical)</span><span>150 cm (safe)</span>
        </div>
        <input type="range" min={10} max={150} value={distance} onChange={(e) => setDistance(Number(e.target.value))} style={{ width: '100%', accentColor: I, cursor: 'pointer' }} />
      </div>
      {/* Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', borderRadius: '0.45rem', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', border: `1px solid ${isCritical ? 'rgba(239,68,68,0.4)' : isAlert ? 'rgba(252,211,77,0.3)' : 'rgba(56,189,248,0.25)'}`, background: isCritical ? 'rgba(239,68,68,0.08)' : isAlert ? 'rgba(252,211,77,0.06)' : 'rgba(56,189,248,0.07)', color: isCritical ? '#EF4444' : isAlert ? '#FCD34D' : C, transition: 'all 0.3s' }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isCritical ? '#EF4444' : isAlert ? '#FCD34D' : C, display: 'inline-block', animation: isAlert ? 'pulse 0.5s infinite' : 'none' }} />
        {isCritical ? '⚠ CRITICAL — Buzzer + Vibration ACTIVE' : isAlert ? '⚡ ALERT — Obstacle Detected!' : '✓ Clear — Path is safe'}
      </div>
      {isAlert && (
        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
          <div style={{ flex: 1, padding: '6px', borderRadius: '4px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', textAlign: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', color: '#F87171', animation: 'pulse 0.6s infinite' }}>🔊 BUZZER</div>
          <div style={{ flex: 1, padding: '6px', borderRadius: '4px', background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', textAlign: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', color: '#FB923C', animation: 'pulse 0.6s infinite' }}>📳 VIBRATE</div>
        </div>
      )}
    </div>
  )
}

/* ─── Library Management Simulator ──────────────────────── */
function LibrarySimulator() {
  const [books, setBooks] = useState([
    { id: 1, title: 'Introduction to Algorithms', author: 'CLRS',              available: true,  issuedTo: null },
    { id: 2, title: 'Clean Code',                 author: 'Robert C. Martin', available: false, issuedTo: 'Ravi K.' },
    { id: 3, title: 'The Pragmatic Programmer',   author: 'Hunt & Thomas',    available: true,  issuedTo: null },
  ])
  const [query, setQuery] = useState('')
  const [log, setLog] = useState([])

  const filtered = books.filter((b) => b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase()))

  const toggle = (id) => {
    setBooks((bs) => bs.map((b) => {
      if (b.id !== id) return b
      const now = new Date().toLocaleTimeString()
      if (b.available) {
        const s = `Student_${Math.floor(Math.random() * 900 + 100)}`
        setLog((l) => [`[${now}] "${b.title}" issued to ${s}`, ...l.slice(0, 3)])
        return { ...b, available: false, issuedTo: s }
      } else {
        setLog((l) => [`[${now}] "${b.title}" returned successfully`, ...l.slice(0, 3)])
        return { ...b, available: true, issuedTo: null }
      }
    }))
  }

  return (
    <div style={{ background: simBg, borderRadius: '0.75rem', padding: '1rem', border: `1px solid ${simBorder}` }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: C, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        ▸ Book Inventory & Issue Demo
      </div>
      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '0.65rem' }}>
        <Search size={12} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title or author..." style={{ width: '100%', paddingLeft: '28px', paddingRight: '12px', paddingTop: '7px', paddingBottom: '7px', background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(100,116,139,0.3)', borderRadius: '0.4rem', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', color: '#CBD5E1', outline: 'none', boxSizing: 'border-box' }} />
      </div>
      {/* Books */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '0.65rem' }}>
        {filtered.map((book) => (
          <div key={book.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 10px', borderRadius: '0.45rem', border: `1px solid ${book.available ? 'rgba(56,189,248,0.22)' : 'rgba(100,116,139,0.22)'}`, background: book.available ? 'rgba(56,189,248,0.04)' : 'rgba(100,116,139,0.04)', transition: 'all 0.2s' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', minWidth: 0 }}>
              <BookOpen size={12} style={{ color: book.available ? C : '#475569', marginTop: '2px', flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', color: '#E2E8F0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{book.title}</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.63rem', color: '#475569' }}>{book.author}</div>
                {!book.available && <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.63rem', color: '#FCD34D' }}>Issued → {book.issuedTo}</div>}
              </div>
            </div>
            <button onClick={() => toggle(book.id)} style={{ flexShrink: 0, marginLeft: '8px', padding: '4px 10px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer', border: `1px solid ${book.available ? 'rgba(99,102,241,0.3)' : 'rgba(100,116,139,0.3)'}`, background: book.available ? 'rgba(99,102,241,0.12)' : 'rgba(100,116,139,0.12)', color: book.available ? '#A5B4FC' : '#94A3B8', transition: 'all 0.2s' }}>
              {book.available ? 'Issue' : 'Return'}
            </button>
          </div>
        ))}
      </div>
      {log.length > 0 && (
        <div style={{ background: 'rgba(15,23,42,0.6)', borderRadius: '0.4rem', padding: '8px', border: '1px solid rgba(100,116,139,0.18)' }}>
          {log.map((entry, i) => <div key={i} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.63rem', color: '#475569', lineHeight: 1.6 }}>{entry}</div>)}
        </div>
      )}
    </div>
  )
}

/* ─── Architecture Flow ──────────────────────────────────── */
function ArchFlow({ steps }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginBottom: '1.25rem' }}>
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div style={{ padding: '4px 10px', borderRadius: '0.45rem', background: 'rgba(17,24,39,0.8)', border: '1px solid rgba(99,102,241,0.25)', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', color: '#CBD5E1' }}>
            {step}
          </div>
          {i < steps.length - 1 && <ChevronRight size={12} style={{ color: I, flexShrink: 0 }} />}
        </React.Fragment>
      ))}
    </div>
  )
}

/* ─── Projects Section ───────────────────────────────────── */
export default function Projects() {
  const projects = [
    {
      num: '01', name: 'NGO Community Portal',
      type: 'Web Development · Live Project', typeColor: C, typeBg: 'rgba(56,189,248,0.1)', typeBorder: 'rgba(56,189,248,0.3)',
      overview: 'Web platform connecting donors with community needs, featuring donor registration/login, categorized donation requests, donation tracking, and impact monitoring.',
      archSteps: ['Donor UI: HTML/CSS/JS', 'Auth & Tracking Logic', 'PythonAnywhere Cloud'],
      liveUrl: 'https://your-pythonanywhere-url.pythonanywhere.com',
      githubUrl: 'https://github.com/HemanthGowda/ngo-portal',
      simulator: <NGOSimulator />,
    },
    {
      num: '02', name: 'Smart Blind Stick',
      type: 'Assistive Hardware · Embedded Systems', typeColor: '#A5B4FC', typeBg: 'rgba(99,102,241,0.1)', typeBorder: 'rgba(99,102,241,0.3)',
      overview: 'Assistive hardware prototype that detects nearby obstacles using ultrasonic sensing and triggers real-time audio and haptic vibration alerts.',
      archSteps: ['Ultrasonic Sensor', 'Arduino Uno MCU', 'Buzzer + Vibration Motor'],
      liveUrl: null,
      githubUrl: 'https://github.com/HemanthGowda/smart-blind-stick',
      simulator: <BlindStickSimulator />,
    },
    {
      num: '03', name: 'Library Management System',
      type: 'Software Engineering · Database', typeColor: '#FCD34D', typeBg: 'rgba(252,211,77,0.08)', typeBorder: 'rgba(252,211,77,0.25)',
      overview: 'Database-backed application to add, update, search, and manage book records, automating book issue/return workflows, student records, and real-time availability.',
      archSteps: ['Java Application Layer', 'JDBC / SQL Queries', 'MySQL Relational DB'],
      liveUrl: null,
      githubUrl: 'https://github.com/HemanthGowda/library-management',
      simulator: <LibrarySimulator />,
    },
  ]

  const SL = { fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.1em' }

  return (
    <section id="projects" style={{ padding: '5rem 0' }} className="px-4 sm:px-6 lg:px-8">
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ height: '1px', width: '48px', background: 'linear-gradient(to right, transparent, rgba(99,102,241,0.6))' }} />
            <span className="section-label">Interactive Project Showcases</span>
          </div>
          <h2 className="section-title">Projects + Simulators</h2>
          <p style={{ fontFamily: 'Inter, sans-serif', color: '#94A3B8', marginTop: '0.75rem', maxWidth: '36rem', fontSize: '0.95rem', lineHeight: 1.65 }}>
            Each project includes a live interactive demo widget — play with the concepts directly on the page.
          </p>
        </div>

        <div id="simulators" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {projects.map((p) => (
            <BentoCard key={p.num} style={{ padding: '2rem' }}>
              <div style={{ position: 'relative', zIndex: 10 }} className="grid md:grid-cols-2 gap-8">
                {/* Info */}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', color: '#374151', fontWeight: 700 }}>#{p.num}</span>
                      <span style={{ padding: '2px 10px', borderRadius: '9999px', border: `1px solid ${p.typeBorder}`, background: p.typeBg, fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', fontWeight: 500, color: p.typeColor }}>{p.type}</span>
                    </div>
                    <h3 style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: '#F8FAFC', marginBottom: '0.75rem' }}>{p.name}</h3>
                    <p style={{ fontFamily: 'Inter, sans-serif', color: '#94A3B8', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{p.overview}</p>
                    <div style={{ marginBottom: '1.25rem' }}>
                      <div style={{ ...SL, marginBottom: '0.5rem' }}>System Architecture</div>
                      <ArchFlow steps={p.archSteps} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-emerald" style={{ padding: '8px 16px', fontSize: '0.8rem', gap: '6px' }}><ExternalLink size={14} /> Live Demo</a>}
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: '8px 16px', fontSize: '0.8rem', gap: '6px' }}><Github size={14} /> GitHub</a>
                  </div>
                </div>
                {/* Simulator */}
                <div>
                  <div style={{ ...SL, marginBottom: '0.75rem' }}>Interactive Demo Widget</div>
                  {p.simulator}
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  )
}
