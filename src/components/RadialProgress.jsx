import React, { useEffect, useState } from 'react'

export default function RadialProgress({ value = 8.525, max = 10, label = '', sublabel = '', compact = false }) {
  const [progress, setProgress] = useState(0)
  const size = compact ? 72 : 160
  const strokeWidth = compact ? 5 : 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / max) * circumference

  useEffect(() => {
    const timer = setTimeout(() => setProgress(value), 400)
    return () => clearTimeout(timer)
  }, [value])

  return (
    <div style={{ display: 'flex', flexDirection: compact ? 'row' : 'column', alignItems: 'center', gap: compact ? '0' : '0.75rem', flexShrink: 0 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} className="progress-ring">
          {/* Background track */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="rgba(245,158,11,0.12)"
            strokeWidth={strokeWidth}
          />
          {/* Amber progress arc */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="url(#amberGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.4,0,0.2,1)' }}
          />
          <defs>
            <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
        </svg>
        {/* Center text */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: compact ? '0.9rem' : '1.5rem', color: '#F59E0B', lineHeight: 1 }}>
            {value}
          </span>
          {!compact && <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#64748B', marginTop: '2px' }}>/10</span>}
        </div>
      </div>

      {/* Labels — only shown in full (non-compact) mode */}
      {!compact && (label || sublabel) && (
        <div style={{ textAlign: 'center' }}>
          {label && <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', fontWeight: 700, color: '#F8FAFC', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{label}</div>}
          {sublabel && <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#475569', marginTop: '2px' }}>{sublabel}</div>}
        </div>
      )}
    </div>
  )
}
