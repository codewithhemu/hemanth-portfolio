import React, { useState } from 'react'
import BentoCard from '../components/BentoCard'
import { Zap, Award, Globe } from 'lucide-react'

const SKILLS = {
  Languages: {
    icon: '{ }', color: '#38BDF8', grad: 'linear-gradient(90deg, #0EA5E9, #38BDF8)',
    items: [{ name: 'C', level: 80 }, { name: 'Java', level: 75 }, { name: 'Python', level: 70 }],
  },
  'Web & Database': {
    icon: '</>', color: '#818CF8', grad: 'linear-gradient(90deg, #6366F1, #818CF8)',
    items: [{ name: 'HTML5', level: 85 }, { name: 'CSS3', level: 85 }, { name: 'JavaScript', level: 78 }, { name: 'MySQL', level: 80 }],
  },
  'Tools & Cloud': {
    icon: '⚙', color: '#FCD34D', grad: 'linear-gradient(90deg, #F59E0B, #FCD34D)',
    items: [{ name: 'Git', level: 80 }, { name: 'GitHub', level: 80 }, { name: 'VS Code', level: 90 }, { name: 'PythonAnywhere', level: 70 }],
  },
}

function SkillBar({ name, level, color, grad }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div style={{ cursor: 'default' }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: hovered ? '#F8FAFC' : '#CBD5E1', transition: 'color 0.2s' }}>{name}</span>
        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', fontWeight: 700, color, opacity: hovered ? 1 : 0, transition: 'opacity 0.2s' }}>{level}%</span>
      </div>
      <div style={{ height: '6px', background: '#1E293B', borderRadius: '9999px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${level}%`, borderRadius: '9999px', background: grad, boxShadow: hovered ? `0 0 10px ${color}50` : 'none', transition: 'all 0.7s ease' }} />
      </div>
    </div>
  )
}

function PulsingBadge() {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '1rem', padding: '1.5rem', border: '1px solid rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.05)' }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '130px', height: '130px', borderRadius: '50%', border: '1px solid rgba(99,102,241,0.15)', pointerEvents: 'none', animation: `radar 3s ease-out ${i}s infinite` }} />
      ))}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 12px', borderRadius: '9999px', background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)' }}>
          <Zap size={12} style={{ color: '#FCD34D' }} />
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#818CF8', fontWeight: 700, letterSpacing: '0.08em' }}>CURRENTLY MASTERING</span>
        </div>
        <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: '#F8FAFC', lineHeight: 1.2 }}>
          Data Structures<br /><span style={{ color: '#818CF8' }}>&amp; Algorithms</span>
        </div>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#475569', maxWidth: '220px' }}>
          Deepening algorithmic thinking through competitive programming and systematic DSA study.
        </p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {['Arrays', 'Trees', 'Graphs', 'DP', 'Sorting'].map((t) => (
            <span key={t} className="skill-badge" style={{ fontSize: '0.65rem' }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Stack() {
  return (
    <section id="stack" style={{ padding: '5rem 0' }} className="px-4 sm:px-6 lg:px-8">
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ height: '1px', width: '48px', background: 'linear-gradient(to right, transparent, rgba(99,102,241,0.6))' }} />
            <span className="section-label">Technical Arsenal</span>
          </div>
          <h2 className="section-title">Skills &amp; Stack</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
            {Object.entries(SKILLS).map(([cat, data]) => (
              <BentoCard key={cat} style={{ padding: '1.25rem' }}>
                <div style={{ position: 'relative', zIndex: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '1rem', color: data.color }}>{data.icon}</span>
                    <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600, fontSize: '0.875rem', color: '#E2E8F0' }}>{cat}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {data.items.map((item) => <SkillBar key={item.name} {...item} color={data.color} grad={data.grad} />)}
                  </div>
                </div>
              </BentoCard>
            ))}

            {/* Certifications */}
            <BentoCard className="sm:col-span-2" style={{ padding: '1.25rem' }}>
              <div style={{ position: 'relative', zIndex: 10 }} className="grid sm:grid-cols-2 gap-6">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
                    <Award size={14} style={{ color: '#FCD34D' }} />
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#FCD34D', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Certifications</span>
                  </div>
                  <div style={{ padding: '0.75rem', borderRadius: '0.75rem', border: '1px solid rgba(252,211,77,0.2)', background: 'rgba(252,211,77,0.04)' }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#CBD5E1', fontWeight: 700, marginBottom: '4px' }}>Introduction to AI and Applications</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#475569' }}>Simplilearn · 2024</div>
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
                    <Globe size={14} style={{ color: '#38BDF8' }} />
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#38BDF8', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Languages</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {['English', 'Kannada', 'Hindi'].map((lang) => (
                      <div key={lang} style={{ padding: '7px 12px', borderRadius: '0.6rem', border: '1px solid rgba(56,189,248,0.2)', background: 'rgba(56,189,248,0.05)', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#7DD3FC', fontWeight: 500 }}>
                        {lang}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </BentoCard>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <PulsingBadge />
            <BentoCard style={{ padding: '1.25rem', flex: 1 }}>
              <div style={{ position: 'relative', zIndex: 10 }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>All Technologies</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['C', 'Java', 'Python', 'HTML5', 'CSS3', 'JavaScript', 'MySQL', 'JDBC', 'Git', 'GitHub', 'VS Code', 'PythonAnywhere', 'Arduino', 'Embedded C', 'DSA', 'OOP', 'REST'].map((tag) => (
                    <span key={tag} className="skill-badge">{tag}</span>
                  ))}
                </div>
              </div>
            </BentoCard>
          </div>
        </div>
      </div>
    </section>
  )
}
