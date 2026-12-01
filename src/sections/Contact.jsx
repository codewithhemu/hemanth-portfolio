import React, { useState } from 'react'
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react'
import BentoCard from '../components/BentoCard'

const I = '#6366F1'
const C = '#38BDF8'

function CopyCard({ icon, label, value }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(value).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="bento-card" onClick={copy} style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', cursor: 'pointer' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '0.75rem', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818CF8', flexShrink: 0 }}>
          {icon}
        </div>
        <div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.63rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '2px' }}>{label}</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem', color: '#E2E8F0', fontWeight: 500 }}>{value}</div>
        </div>
      </div>
      <div style={{ color: copied ? C : '#374151', flexShrink: 0, padding: '6px', borderRadius: '0.4rem', transition: 'color 0.2s' }}>
        {copied ? <Check size={15} /> : <Copy size={15} />}
      </div>
    </div>
  )
}

export default function Contact({ onToast }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1000))
    setSubmitting(false)
    setForm({ name: '', email: '', message: '' })
    onToast('Message sent! Hemanth will get back to you soon. 🚀')
  }

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: '0.65rem',
    background: 'rgba(9,13,22,0.6)', border: '1px solid rgba(100,116,139,0.3)',
    fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#E2E8F0',
    outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s ease',
  }

  return (
    <section id="contact" style={{ padding: '5rem 0' }} className="px-4 sm:px-6 lg:px-8">
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ height: '1px', width: '48px', background: 'linear-gradient(to right, transparent, rgba(99,102,241,0.6))' }} />
            <span className="section-label">Get In Touch</span>
          </div>
          <h2 className="section-title">Contact</h2>
          <p style={{ fontFamily: 'Inter, sans-serif', color: '#94A3B8', marginTop: '0.75rem', maxWidth: '36rem', fontSize: '0.95rem', lineHeight: 1.65 }}>
            Open to SWE internships, collaborations, and interesting projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <CopyCard icon={<Mail size={18} />} label="Email" value="hemanth51gowda@gmail.com" />
            <CopyCard icon={<Phone size={18} />} label="Phone" value="+91 9742751456" />
            <CopyCard icon={<MapPin size={18} />} label="Location" value="Sominakoppa, Shivamogga, Karnataka" />
            <div className="bento-card" style={{ padding: '1.25rem', marginTop: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.65rem' }}>
                <span style={{ position: 'relative', display: 'flex', width: '10px', height: '10px' }}>
                  <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: C, opacity: 0.6, animation: 'pulse 1.5s infinite' }} />
                  <span style={{ position: 'relative', display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: C }} />
                </span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.68rem', color: C, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Available for Opportunities</span>
              </div>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#94A3B8' }}>
                Actively seeking SWE &amp; Web Development internships. Response within 24 hours.
              </p>
            </div>
          </div>

          <BentoCard style={{ padding: '1.75rem' }}>
            <form onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#6366F1', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.25rem' }}>
                ▸ Send a Message
              </div>
              {[{ label: 'Name', name: 'name', type: 'text', placeholder: 'Your full name' }, { label: 'Email', name: 'email', type: 'email', placeholder: 'your@email.com' }].map((f) => (
                <div key={f.name}>
                  <label style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.63rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>{f.label}</label>
                  <input name={f.name} type={f.type} value={form[f.name]} onChange={handleChange} required placeholder={f.placeholder} style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = 'rgba(99,102,241,0.6)')} onBlur={e => (e.target.style.borderColor = 'rgba(100,116,139,0.3)')} />
                </div>
              ))}
              <div>
                <label style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.63rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} required rows={4} placeholder="Tell me about the opportunity..." style={{ ...inputStyle, resize: 'none' }}
                  onFocus={e => (e.target.style.borderColor = 'rgba(99,102,241,0.6)')} onBlur={e => (e.target.style.borderColor = 'rgba(100,116,139,0.3)')} />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary" style={{ width: '100%', padding: '0.875rem', justifyContent: 'center', gap: '8px', marginTop: '0.25rem', opacity: submitting ? 0.8 : 1 }}>
                {submitting
                  ? <><div style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />Sending...</>
                  : <><Send size={16} /> Send Message</>}
              </button>
            </form>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
