import { useState, useEffect, useRef, useCallback } from 'react'
import axios from 'axios'

const BACKEND = 'http://localhost:5000'

// ─── Web Speech API TTS ───────────────────────────────────────────────────────
function speak(text) {
  if (!text || typeof window === 'undefined') return
  if (!window.speechSynthesis) return
  // Cancel any ongoing speech first
  window.speechSynthesis.cancel()
  const utt = new SpeechSynthesisUtterance(text)
  utt.lang = 'en-IN'
  utt.rate = 0.95
  utt.pitch = 1.0
  utt.volume = 1.0
  window.speechSynthesis.speak(utt)
}

// ─── Mini sub-components ──────────────────────────────────────────────────────

function SectionLabel({ color, label }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
      <div style={{ width:'3px', height:'14px', borderRadius:'2px', background:color, boxShadow:`0 0 7px ${color}` }} />
      <span className="font-display" style={{ fontSize:'9px', letterSpacing:'0.15em', color, textTransform:'uppercase' }}>{label}</span>
    </div>
  )
}

function ConfidenceBar({ value }) {
  const color = value > 70 ? 'var(--emerald)' : value > 40 ? 'var(--amber)' : '#ef4444'
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
      <span style={{ fontFamily:'IBM Plex Mono', fontSize:'10px', color:'var(--text-muted)', whiteSpace:'nowrap' }}>Confidence</span>
      <div style={{ flex:1, height:'4px', borderRadius:'2px', background:'rgba(0,0,0,0.3)' }}>
        <div style={{ height:'100%', borderRadius:'2px', background:color, width:`${value}%`, transition:'width 0.5s ease' }} />
      </div>
      <span style={{ fontFamily:'IBM Plex Mono', fontSize:'10px', color:'var(--text-secondary)', minWidth:'30px', textAlign:'right' }}>{value}%</span>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function Detection() {
  const [data, setData]         = useState({ letter:'', word:'', sentence:'', confidence:0, isBufferActive:false })
  const [history, setHistory]   = useState([])
  const [pollCount, setPollCount] = useState(0)
  const [connected, setConnected] = useState(false)
  const [speaking, setSpeaking]   = useState(false)
  const [cleared, setCleared]     = useState(false)

  const prevWordRef    = useRef('')
  const prevLetterRef  = useRef('')
  const speakTimerRef  = useRef(null)

  // ── Poll backend every 800ms 
  useEffect(() => {
    const id = setInterval(async () => {
      try {
        const res = await axios.get(`${BACKEND}/get-data`, { timeout: 900 })
        const d = res.data
        setData(d)
        setConnected(true)
        setPollCount(c => c + 1)

        // Speak newly completed word/direct-word
        if (d.word && d.word !== prevWordRef.current) {
          prevWordRef.current = d.word
          setHistory(prev => [
            { text: d.word, time: new Date().toLocaleTimeString() },
            ...prev
          ].slice(0, 10))

          // Speak it
          speak(d.word)
          setSpeaking(true)
          clearTimeout(speakTimerRef.current)
          speakTimerRef.current = setTimeout(() => setSpeaking(false), 2500)
        }
      } catch {
        setConnected(false)
      }
    }, 800)
    return () => { clearInterval(id); clearTimeout(speakTimerRef.current) }
  }, [])

  const handleClear = useCallback(() => {
    setHistory([])
    prevWordRef.current = ''
    prevLetterRef.current = ''
    setPollCount(0)
    setCleared(true)
    setTimeout(() => setCleared(false), 1200)
  }, [])

  const handleSpeak = useCallback(() => {
    if (data.sentence) { speak(data.sentence); setSpeaking(true); setTimeout(() => setSpeaking(false), 3000) }
    else if (data.word) { speak(data.word); setSpeaking(true); setTimeout(() => setSpeaking(false), 2000) }
  }, [data])

  // ── Layout variables ──────────────────────────────────────────────────────
  const S = { fontFamily:'IBM Plex Mono' }

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', padding:'10px 16px 10px', overflow:'hidden', gap:'8px' }}>

      {/* ── Header bar ───────────────────────────────────────────────────── */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
          <div style={{ width:'20px', height:'1px', background:'var(--cyan)' }} />
          <span className="font-display" style={{ fontSize:'10px', letterSpacing:'0.15em', color:'var(--text-muted)', textTransform:'uppercase' }}>MODULE 02</span>
          <h2 className="font-display" style={{ fontSize:'clamp(1rem,2.5vw,1.4rem)', fontWeight:900, color:'var(--text-primary)', margin:0 }}>
            Live Detection<span style={{ color:'var(--cyan)' }}>.</span>
          </h2>
        </div>

        {/* Connection badge */}
        <div style={{
          display:'flex', alignItems:'center', gap:'6px',
          padding:'4px 12px', borderRadius:'20px', ...S, fontSize:'10px',
          color: connected ? 'var(--emerald)' : '#f87171',
          background: connected ? 'rgba(52,211,153,0.08)' : 'rgba(248,113,113,0.08)',
          border: connected ? '1px solid rgba(52,211,153,0.25)' : '1px solid rgba(248,113,113,0.25)'
        }}>
          <div className={connected ? 'status-dot-running' : ''} style={{ width:'6px', height:'6px', borderRadius:'50%', background: connected ? 'var(--emerald)' : '#f87171' }} />
          {connected ? 'Backend Connected' : 'Backend Offline — run python app.py'}
        </div>
      </div>

      {/* ── Main grid ────────────────────────────────────────────────────── */}
      <div style={{ flex:1, display:'grid', gridTemplateColumns:'3fr 2fr', gap:'10px', minHeight:0 }}>

        {/* LEFT — Video + sentence */}
        <div style={{ display:'flex', flexDirection:'column', gap:'8px', minHeight:0 }}>

          {/* Video feed */}
          <div className="glass-card bracket-card" style={{ borderRadius:'14px', padding:'10px', display:'flex', flexDirection:'column', gap:'8px', flex:1, minHeight:0 }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <SectionLabel color="var(--cyan)" label="Live Camera Feed" />
              {connected && (
                <div style={{ display:'flex', alignItems:'center', gap:'5px', ...S, fontSize:'10px', color:'rgba(34,211,238,0.5)' }}>
                  <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#ef4444' }} className="status-dot-running" />
                  REC
                </div>
              )}
            </div>

            <div style={{
              flex:1, borderRadius:'10px', overflow:'hidden', position:'relative',
              background:'#000', border:'1px solid rgba(34,211,238,0.08)', minHeight:'120px'
            }}>
              {connected ? (
                <img
                  src={`${BACKEND}/video-feed`}
                  alt="Live ISL Detection"
                  style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                  onError={() => setConnected(false)}
                />
              ) : (
                <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'8px' }}>
                  <div style={{ fontSize:'32px', opacity:0.15 }}>📷</div>
                  <div className="font-display" style={{ fontSize:'10px', letterSpacing:'0.1em', color:'var(--text-muted)', textTransform:'uppercase' }}>Camera Offline</div>
                  <div style={{ ...S, fontSize:'9px', color:'var(--text-muted)', opacity:0.6 }}>python app.py</div>
                </div>
              )}

              {connected && <>
                {/* Corner brackets */}
                {[['top:8px','left:8px','borderTop','borderLeft'],['top:8px','right:8px','borderTop','borderRight'],
                  ['bottom:8px','left:8px','borderBottom','borderLeft'],['bottom:8px','right:8px','borderBottom','borderRight']].map(([v,h,b1,b2],i)=>(
                  <div key={i} style={{
                    position:'absolute', width:'14px', height:'14px',
                    [v.split(':')[0]]: v.split(':')[1],
                    [h.split(':')[0]]: h.split(':')[1],
                    [b1]: '2px solid var(--cyan)',
                    [b2]: '2px solid var(--cyan)'
                  }} />
                ))}
                {/* Confidence overlay */}
                <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'8px 10px', background:'linear-gradient(transparent, rgba(2,4,8,0.85))' }}>
                  <ConfidenceBar value={data.confidence} />
                </div>
              </>}
            </div>
          </div>

          {/* Sentence + speak */}
          <div className="glass-card" style={{ borderRadius:'12px', padding:'10px 14px', flexShrink:0 }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'6px' }}>
              <SectionLabel color="var(--emerald)" label="Sentence" />
              <button
                onClick={handleSpeak}
                disabled={!data.sentence && !data.word}
                className={speaking ? 'speaking-badge' : 'btn-ghost'}
                style={{
                  padding:'4px 12px', borderRadius:'8px', fontSize:'10px', fontFamily:'IBM Plex Mono',
                  border: speaking ? 'none' : '1px solid var(--border-hover)',
                  background: speaking ? 'rgba(52,211,153,0.15)' : 'var(--cyan-dim)',
                  color: speaking ? 'var(--emerald)' : 'var(--cyan)',
                  cursor:'pointer', display:'flex', alignItems:'center', gap:'5px',
                  opacity: (!data.sentence && !data.word) ? 0.4 : 1
                }}
              >
                {speaking ? <>
                  <div style={{ display:'flex', gap:'2px', alignItems:'flex-end', height:'12px' }}>
                    {[0,1,2,3].map(i=>(
                      <div key={i} className="wave-bar" style={{ background:'var(--emerald)', height:'10px', animationDelay:`${i*0.12}s` }} />
                    ))}
                  </div>
                  Speaking...
                </> : '🔊 Speak'}
              </button>
            </div>
            <div style={{ fontFamily:'IBM Plex Sans, sans-serif', fontSize:'14px', color:'var(--text-primary)', minHeight:'20px', lineHeight:1.5 }}>
              {data.sentence || <span style={{ ...S, fontSize:'11px', color:'var(--text-muted)' }}>sentence will appear here...</span>}
            </div>
          </div>
        </div>

        {/* RIGHT — data panels */}
        <div style={{ display:'flex', flexDirection:'column', gap:'8px', minHeight:0 }}>

          {/* Current sign */}
          <div className="glass-card bracket-card" style={{ borderRadius:'14px', padding:'10px 14px', flex:'0 0 auto' }}>
            <SectionLabel color="var(--amber)" label="Current Sign" />
            <div style={{ display:'flex', alignItems:'center', justifyContent:'center', marginTop:'6px', minHeight:'60px', borderRadius:'10px', background:'var(--bg-inner)', border:`1px solid rgba(var(--amber-rgb),0.1)` }}>
              {data.letter ? (
                <div style={{ textAlign:'center' }}>
                  <div key={data.letter} className="font-display" style={{
                    fontSize:'clamp(2rem,6vw,3.5rem)', fontWeight:900, color:'var(--amber)',
                    textShadow:'0 0 20px rgba(var(--amber-rgb),0.45)',
                    animation:'slideUp 0.3s ease-out'
                  }}>
                    {data.letter}
                  </div>
                  {data.isBufferActive && <div style={{ fontSize:'10px', ...S, color:'var(--cyan)', opacity:0.6 }}>buffering...</div>}
                </div>
              ) : (
                <span style={{ ...S, fontSize:'10px', color:'var(--text-muted)' }}>awaiting gesture...</span>
              )}
            </div>
          </div>

          {/* Word buffer */}
          <div className="glass-card" style={{ borderRadius:'12px', padding:'10px 14px', flex:'0 0 auto' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'5px' }}>
              <SectionLabel color="var(--violet)" label="Word Buffer" />
              {data.isBufferActive && (
                <div style={{ display:'flex', gap:'2px', alignItems:'flex-end', height:'14px' }}>
                  {[0,1,2].map(i=>(
                    <div key={i} className="wave-bar" style={{ background:'var(--violet)', height:'12px', animationDelay:`${i*0.15}s` }} />
                  ))}
                </div>
              )}
            </div>
            <div className={`font-display cursor-blink`} style={{ fontSize:'clamp(1rem,2vw,1.4rem)', color:'var(--violet)', minHeight:'24px' }}>
              {data.word || <span style={{ ...S, fontSize:'11px', color:'var(--text-muted)', fontFamily:'IBM Plex Mono' }}>—</span>}
            </div>
          </div>

          {/* Word history */}
          <div className="glass-card" style={{ borderRadius:'12px', padding:'10px 14px', flex:1, display:'flex', flexDirection:'column', minHeight:0 }}>
            <SectionLabel color="#8b5cf6" label="Word History" />
            <div style={{ flex:1, overflowY:'auto', marginTop:'8px', display:'flex', flexDirection:'column', gap:'4px' }}>
              {history.length === 0 ? (
                <div style={{ ...S, fontSize:'10px', color:'var(--text-muted)', textAlign:'center', paddingTop:'8px' }}>— no words yet —</div>
              ) : history.map((h, i) => (
                <div key={i} style={{
                  display:'flex', alignItems:'center', justifyContent:'space-between',
                  padding:'5px 8px', borderRadius:'6px',
                  background:'var(--bg-inner)', border:'1px solid rgba(139,92,246,0.1)'
                }}>
                  <span className="font-display" style={{ fontSize:'11px', color:'var(--text-primary)' }}>{h.text}</span>
                  <span style={{ ...S, fontSize:'9px', color:'var(--text-muted)' }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats + clear */}
          <div className="glass-card" style={{ borderRadius:'12px', padding:'10px 14px', flexShrink:0 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'6px', marginBottom:'8px' }}>
              {[
                { label:'Polls',   val: pollCount,                           color:'var(--cyan)' },
                { label:'Words',   val: history.length,                      color:'var(--amber)' },
                { label:'Buffer',  val: data.isBufferActive ? 'ON' : 'OFF',  color: data.isBufferActive ? 'var(--violet)' : 'var(--text-muted)' },
                { label:'Signal',  val: `${data.confidence}%`,               color: data.confidence>70 ? 'var(--emerald)' : 'var(--amber)' },
              ].map((s,i)=>(
                <div key={i} style={{ borderRadius:'8px', padding:'5px 6px', textAlign:'center', background:'var(--bg-inner)', border:'1px solid var(--border-subtle)' }}>
                  <div className="font-display" style={{ fontSize:'14px', fontWeight:700, color:s.color }}>{s.val}</div>
                  <div style={{ ...S, fontSize:'9px', color:'var(--text-muted)', marginTop:'1px' }}>{s.label}</div>
                </div>
              ))}
            </div>
            <button
              onClick={handleClear}
              className="btn-ghost font-display"
              style={{ width:'100%', padding:'6px', borderRadius:'8px', fontSize:'10px', letterSpacing:'0.1em', fontWeight:700, textTransform:'uppercase', cursor:'pointer', color: cleared ? 'var(--emerald)' : 'var(--cyan)' }}
            >
              {cleared ? '✓ Cleared' : '✕ Clear'}
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom hint ──────────────────────────────────────────────────── */}
      <div style={{ flexShrink:0, borderRadius:'8px', padding:'6px 12px', background:'rgba(34,211,238,0.03)', border:'1px solid rgba(34,211,238,0.07)', ...S, fontSize:'9px', color:'var(--text-muted)' }}>
        <span style={{ color:'var(--cyan)', opacity:0.7 }}>// </span>
        Hold sign <span style={{ color:'var(--cyan)' }}>2.5s</span> to detect · <span style={{ color:'var(--cyan)' }}>STOP</span> sign starts/stops letter buffering · <span style={{ color:'var(--cyan)' }}>HELLO SORRY PLEASE THANK YOU</span> detected directly → spoken automatically
      </div>
    </div>
  )
}
