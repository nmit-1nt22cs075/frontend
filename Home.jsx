import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const features = [
  { icon: '🎯', title: 'Real-Time Detection', desc: 'Processes webcam at 30fps with MediaPipe landmarks' },
  { icon: '🧠', title: 'ML Powered',          desc: 'Random Forest on 28 ISL signs + common words' },
  { icon: '🔊', title: 'Text to Speech',      desc: 'Web Speech API — instant spoken output' },
  { icon: '⚡', title: 'Low Latency',         desc: 'Sub-100ms gesture to audio pipeline' },
]

const stats = [
  { val: '8',    label: 'ISL Signs' },
  { val: '95%',    label: 'Accuracy' },
  { val: '<100ms', label: 'Latency' },
]

export default function Home() {
  const navigate = useNavigate()
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 50) }, [])

  return (
    <div style={{ height: '100%', overflow: 'hidden', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ maxWidth: '960px', width: '100%', animation: mounted ? 'fadeIn 0.5s ease-out' : 'none', opacity: mounted ? 1 : 0 }}>

        {/* Two-column layout: hero left, features right */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'center' }}>

          {/* LEFT — Hero */}
          <div>
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '5px 14px', borderRadius: '20px', marginBottom: '18px',
              background: 'var(--cyan-dim)', border: '1px solid var(--border-hover)',
              color: 'var(--cyan)', fontSize: '11px', fontFamily: 'IBM Plex Mono'
            }}>
              <div className="status-dot-running" style={{ width:'7px', height:'7px', borderRadius:'50%', background:'var(--cyan)' }} />
              ISL · AI-Powered · Real-Time
            </div>

            {/* Title */}
            <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: '14px', color: 'var(--text-primary)' }}>
              ISL<span style={{ color: 'var(--cyan)' }}> to </span>Speech
              <br />
              <span style={{ fontSize: '0.42em', fontWeight: 400, letterSpacing: '0.18em', color: 'var(--text-muted)' }}>
                TRANSLATOR
              </span>
            </h1>

            <p style={{ fontSize: '12px', fontFamily: 'IBM Plex Mono', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '20px', maxWidth: '360px' }}>
              Real-time computer vision that translates{' '}
              <span style={{ color: 'var(--cyan)' }}>Indian Sign Language</span> gestures into spoken words — no specialized hardware needed.
            </p>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => navigate('/detection')}
                className="btn-cyan font-display"
                style={{ padding: '11px 24px', borderRadius: '10px', fontSize: '11px', letterSpacing: '0.1em', fontWeight: 700, textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}
              >
                ▶ Start Detection
              </button>
              <button
                onClick={() => navigate('/about')}
                className="btn-ghost font-display"
                style={{ padding: '11px 20px', borderRadius: '10px', fontSize: '11px', letterSpacing: '0.1em', fontWeight: 700, textTransform: 'uppercase', cursor: 'pointer' }}
              >
                Learn More →
              </button>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '22px' }}>
              {stats.map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div className="font-display glow-text" style={{ fontSize: 'clamp(1.1rem,2.5vw,1.6rem)', fontWeight: 900, color: 'var(--cyan)' }}>
                    {s.val}
                  </div>
                  <div style={{ fontSize: '9px', fontFamily: 'IBM Plex Mono', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '2px' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Feature cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, var(--border-hover))' }} />
              <span className="font-display" style={{ fontSize: '9px', letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>CAPABILITIES</span>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, var(--border-hover), transparent)' }} />
            </div>

            {features.map((f, i) => (
              <div key={i} className="glass-card" style={{
                borderRadius: '12px', padding: '13px 16px',
                display: 'flex', gap: '13px', alignItems: 'flex-start',
                animation: `slideUp 0.4s ease-out ${i*80}ms both`
              }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px', flexShrink: 0,
                  background: 'var(--cyan-dim)', border: '1px solid var(--border-subtle)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px'
                }}>
                  {f.icon}
                </div>
                <div>
                  <div className="font-display" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '3px', letterSpacing: '0.04em' }}>
                    {f.title}
                  </div>
                  <div style={{ fontSize: '10px', fontFamily: 'IBM Plex Mono', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {f.desc}
                  </div>
                </div>
              </div>
            ))}

            {/* Tech stack footer */}
            <div style={{ fontSize: '10px', fontFamily: 'IBM Plex Mono', color: 'var(--text-muted)', textAlign: 'center', marginTop: '2px', opacity: 0.7 }}>
              OpenCV · MediaPipe · scikit-learn · Flask · React
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
