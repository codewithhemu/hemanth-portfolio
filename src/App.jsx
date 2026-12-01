import React, { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import TerminalModal from './components/Terminal'
import ResumeModal from './components/ResumeModal'
import Toast from './components/Toast'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Stack from './sections/Stack'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode')
      document.body.style.backgroundColor = '#090D16'
    } else {
      document.body.classList.add('light-mode')
      document.body.style.backgroundColor = '#F8FAFC'
    }
  }, [darkMode])

  // Ctrl+K opens terminal
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setTerminalOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const showToast = useCallback((msg) => setToast(msg), [])
  const openResume = useCallback(() => setResumeOpen(true), [])

  return (
    <div style={{ minHeight: '100vh', backgroundColor: darkMode ? '#090D16' : '#F8FAFC', color: darkMode ? '#F8FAFC' : '#0F172A', position: 'relative', overflowX: 'hidden' }}>

      {/* Dot-grid texture */}
      <div className="dot-grid" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, opacity: darkMode ? 1 : 0.5 }} />

      {/* Indigo radial glow */}
      <div style={{ position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)', width: '900px', height: '600px', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(circle at 50% 0%, rgba(99,102,241,0.18) 0%, transparent 60%)' }} />

      {/* Cyan glow — bottom right */}
      <div style={{ position: 'fixed', bottom: '-200px', right: '-200px', width: '600px', height: '600px', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 65%)' }} />

      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar
          darkMode={darkMode}
          toggleDark={() => setDarkMode((d) => !d)}
          onTerminal={() => setTerminalOpen(true)}
          onResume={openResume}
        />
        <main>
          <Hero onResume={openResume} />
          <Projects />
          <Stack />
          <Contact onToast={showToast} />
        </main>
        <Footer onTerminal={() => setTerminalOpen(true)} />
      </div>

      {terminalOpen && (
        <TerminalModal
          onClose={() => setTerminalOpen(false)}
          onResume={() => { setTerminalOpen(false); setResumeOpen(true) }}
        />
      )}
      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
