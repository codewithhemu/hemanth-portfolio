import React, { useState, useRef, useEffect } from 'react'
import { X, Terminal as TermIcon } from 'lucide-react'

const COMMANDS = {
  help: () => [
    { type: 'info', text: '╔══════════════════════════════════════╗' },
    { type: 'info', text: '║   HEMANTH.SB // TERMINAL v1.0.0      ║' },
    { type: 'info', text: '╚══════════════════════════════════════╝' },
    { type: 'gap' },
    { type: 'cmd',   text: '  about      →  Bio & academic telemetry' },
    { type: 'cmd',   text: '  projects   →  List all projects' },
    { type: 'cmd',   text: '  skills     →  Technical skill matrix' },
    { type: 'cmd',   text: '  contact    →  Get in touch' },
    { type: 'cmd',   text: '  resume     →  View full resume' },
    { type: 'cmd',   text: '  clear      →  Clear terminal' },
    { type: 'gap' },
    { type: 'muted', text: '  Type any command and press Enter ↵' },
  ],
  about: () => [
    { type: 'gap' },
    { type: 'title',  text: '▸ HEMANTH GOWDA S B' },
    { type: 'gap' },
    { type: 'text',   text: '  Role      CSE Undergraduate & Software Engineer' },
    { type: 'text',   text: '  College   PES Institute of Technology & Management' },
    { type: 'text',   text: '  Location  Shivamogga, Karnataka, India' },
    { type: 'gap' },
    { type: 'metric', text: '  CGPA      8.525 / 10.0  (B.E. CSE · VTU · 2025–2029)' },
    { type: 'gap' },
    { type: 'text',   text: '  Focus: Full-stack web, relational databases,' },
    { type: 'text',   text: '         embedded systems & assistive technology.' },
    { type: 'gap' },
    { type: 'muted',  text: '  Currently seeking SWE & Web Internships.' },
    { type: 'gap' },
  ],
  projects: () => [
    { type: 'gap' },
    { type: 'title',  text: '▸ PROJECT INDEX' },
    { type: 'gap' },
    { type: 'metric', text: '  [01]  NGO Community Portal' },
    { type: 'text',   text: '        Stack: HTML · CSS · JS · PythonAnywhere' },
    { type: 'link',   text: '        Status: LIVE IN PRODUCTION ✓' },
    { type: 'gap' },
    { type: 'metric', text: '  [02]  Smart Blind Stick' },
    { type: 'text',   text: '        Stack: Arduino Uno · Ultrasonic Sensor · C' },
    { type: 'cmd',    text: '        Status: Prototype Complete' },
    { type: 'gap' },
    { type: 'metric', text: '  [03]  Library Management System' },
    { type: 'text',   text: '        Stack: Java · JDBC · MySQL' },
    { type: 'cmd',    text: '        Status: Functional' },
    { type: 'gap' },
    { type: 'muted',  text: '  → Scroll to #projects to explore interactive demos.' },
    { type: 'gap' },
  ],
  skills: () => [
    { type: 'gap' },
    { type: 'title',  text: '▸ TECHNICAL SKILL MATRIX' },
    { type: 'gap' },
    { type: 'metric', text: '  LANGUAGES' },
    { type: 'text',   text: '  ├── C          ████████░░  80%' },
    { type: 'text',   text: '  ├── Java        ███████░░░  75%' },
    { type: 'text',   text: '  └── Python      ███████░░░  70%' },
    { type: 'gap' },
    { type: 'metric', text: '  WEB & DATABASE' },
    { type: 'text',   text: '  ├── HTML5       █████████░  85%' },
    { type: 'text',   text: '  ├── CSS3        █████████░  85%' },
    { type: 'text',   text: '  ├── JavaScript  ████████░░  78%' },
    { type: 'text',   text: '  └── MySQL       ████████░░  80%' },
    { type: 'gap' },
    { type: 'metric', text: '  TOOLS & CLOUD' },
    { type: 'text',   text: '  ├── Git/GitHub  ████████░░  80%' },
    { type: 'text',   text: '  ├── VS Code     █████████░  90%' },
    { type: 'text',   text: '  └── PythonAnywhere  ███████░░░  70%' },
    { type: 'gap' },
    { type: 'link',   text: '  ⚡ Currently Mastering: Data Structures & Algorithms' },
    { type: 'gap' },
  ],
  contact: () => [
    { type: 'gap' },
    { type: 'title',  text: '▸ CONTACT INFORMATION' },
    { type: 'gap' },
    { type: 'metric', text: '  Email     hemanth51gowda@gmail.com' },
    { type: 'metric', text: '  Phone     +91 9742751456' },
    { type: 'text',   text: '  Location  Sominakoppa, Shivamogga, Karnataka' },
    { type: 'gap' },
    { type: 'muted',  text: '  → Scroll to #contact to send a message.' },
    { type: 'gap' },
  ],
}

function lineColor(type) {
  switch (type) {
    case 'title':  return '#818CF8'
    case 'metric': return '#38BDF8'
    case 'link':   return '#FCD34D'
    case 'cmd':    return '#A5B4FC'
    case 'info':   return '#6366F1'
    case 'muted':  return '#475569'
    case 'error':  return '#F87171'
    default:       return '#CBD5E1'
  }
}

export default function TerminalModal({ onClose, onResume }) {
  const [history, setHistory] = useState([
    { type: 'info', text: 'Welcome to HEMANTH.SB Terminal — Type `help` to begin.' },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [history])

  const run = (cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    const prompt = { type: 'prompt', text: `visitor@hemanth.sb:~$ ${cmd}` }
    if (trimmed === 'clear') { setHistory([]); return }
    if (!trimmed) { setHistory((h) => [...h, prompt]); return }
    // Special: resume opens the modal then closes terminal
    if (trimmed === 'resume') {
      setHistory((h) => [...h, prompt, { type: 'link', text: '  Opening resume viewer...' }])
      setCmdHistory((h) => [trimmed, ...h])
      setHistIdx(-1)
      setTimeout(() => { onResume?.() }, 300)
      return
    }
    if (COMMANDS[trimmed]) {
      setHistory((h) => [...h, prompt, ...COMMANDS[trimmed]()])
    } else {
      setHistory((h) => [...h, prompt, { type: 'error', text: `  command not found: ${trimmed}. Type 'help'.` }])
    }
    setCmdHistory((h) => [trimmed, ...h])
    setHistIdx(-1)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') { run(input); setInput('') }
    else if (e.key === 'ArrowUp') { e.preventDefault(); const i = Math.min(histIdx + 1, cmdHistory.length - 1); setHistIdx(i); setInput(cmdHistory[i] || '') }
    else if (e.key === 'ArrowDown') { e.preventDefault(); const i = Math.max(histIdx - 1, -1); setHistIdx(i); setInput(i === -1 ? '' : cmdHistory[i]) }
    else if (e.key === 'Escape') { onClose() }
  }

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: 'rgba(9,13,22,0.88)', backdropFilter: 'blur(10px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="terminal-bg"
        style={{ borderRadius: '1rem', width: '100%', maxWidth: '680px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', boxShadow: '0 0 80px rgba(99,102,241,0.2), 0 40px 80px rgba(0,0,0,0.5)' }}
      >
        {/* Title bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid rgba(99,102,241,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(248,113,113,0.7)', cursor: 'pointer' }} onClick={onClose} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(251,191,36,0.7)' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(99,102,241,0.7)' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem', color: '#6366F1' }}>
              <TermIcon size={12} /> hemanth.sb — terminal
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#475569', cursor: 'pointer', display: 'flex' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#CBD5E1')} onMouseLeave={e => (e.currentTarget.style.color = '#475569')}>
            <X size={15} />
          </button>
        </div>

        {/* Output */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1px', minHeight: 0 }}>
          {history.map((line, i) => (
            <div
              key={i}
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '0.75rem',
                lineHeight: '1.6',
                whiteSpace: 'pre',
                color: line.type === 'prompt' ? '#6366F1' : line.type === 'gap' ? 'transparent' : lineColor(line.type),
                marginTop: line.type === 'prompt' ? '0.5rem' : 0,
                fontWeight: line.type === 'title' ? 700 : 400,
              }}
            >
              {line.type === 'gap' ? '\u00A0' : line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px', borderTop: '1px solid rgba(99,102,241,0.2)' }}>
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem', color: '#6366F1', flexShrink: 0 }}>
            visitor@hemanth.sb:~$
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#E2E8F0', caretColor: '#6366F1' }}
            placeholder="type a command..."
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
    </div>
  )
}
