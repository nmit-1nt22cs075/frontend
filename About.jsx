const stack = [
  { icon:'👁️', name:'Sign Detection',  tech:'OpenCV + MediaPipe' },
  { icon:'🧠', name:'ML Classifier',   tech:'scikit-learn Random Forest' },
  { icon:'🔊', name:'Text to Speech',  tech:'Web Speech API' },
  { icon:'⚙️', name:'REST API',        tech:'Python Flask' },
  { icon:'🖥️', name:'Dashboard',       tech:'React + Vite + Tailwind' },
]

const timeline = [
  { phase:'01', title:'Data Collection', desc:'1000+ images/sign via webcam with MediaPipe landmarks' },
  { phase:'02', title:'Model Training',  desc:'Random Forest on extracted hand landmark features' },
  { phase:'03', title:'Integration',     desc:'Flask backend + real-time webcam + TTS pipeline' },
  { phase:'04', title:'Dashboard',       desc:'React frontend with live prediction & speech output' },
]

function SectionLabel({ color, label }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'10px' }}>
      <div style={{ width:'3px', height:'14px', borderRadius:'2px', background:color, boxShadow:`0 0 7px ${color}` }} />
      <span className="font-display" style={{ fontSize:'9px', letterSpacing:'0.15em', color, textTransform:'uppercase' }}>{label}</span>
    </div>
  )
}

export default function About() {
  return (
    <div style={{ height:'100%', overflow:'auto', padding:'12px 16px' }}>
      <div style={{ maxWidth:'1000px', margin:'0 auto', display:'flex', flexDirection:'column', gap:'10px' }}>

        {/* Header */}
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'2px' }}>
            <div style={{ width:'16px', height:'1px', background:'var(--cyan)' }} />
            <span className="font-display" style={{ fontSize:'9px', letterSpacing:'0.15em', color:'var(--text-muted)', textTransform:'uppercase' }}>Module 03</span>
          </div>
          <h2 className="font-display" style={{ fontSize:'clamp(1.2rem,3vw,1.8rem)', fontWeight:900, color:'var(--text-primary)', margin:0 }}>
            About the Project<span style={{ color:'var(--cyan)' }}>.</span>
          </h2>
        </div>

        {/* Two columns */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>

          {/* LEFT */}
          <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>

            {/* Mission */}
            <div className="glass-card bracket-card" style={{ borderRadius:'12px', padding:'14px' }}>
              <SectionLabel color="var(--cyan)" label="Mission" />
              <p style={{ fontFamily:'IBM Plex Mono', fontSize:'11px', color:'var(--text-secondary)', lineHeight:1.7, margin:0 }}>
                Over <span style={{ color:'var(--amber)', fontWeight:600 }}>70 million</span> people in India use sign language as their primary communication mode.
                This project bridges the gap between the deaf and hearing communities — no specialized hardware required.
              </p>
            </div>

            {/* Tech stack */}
            <div className="glass-card" style={{ borderRadius:'12px', padding:'14px' }}>
              <SectionLabel color="var(--violet)" label="Technology Stack" />
              <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
                {stack.map((t,i)=>(
                  <div key={i} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'6px 10px', borderRadius:'8px', background:'var(--bg-inner)', border:'1px solid var(--border-subtle)' }}>
                    <span style={{ fontSize:'15px', width:'24px', textAlign:'center' }}>{t.icon}</span>
                    <div>
                      <div className="font-display" style={{ fontSize:'10px', fontWeight:700, color:'var(--text-primary)' }}>{t.name}</div>
                      <div style={{ fontFamily:'IBM Plex Mono', fontSize:'9px', color:'var(--cyan)' }}>{t.tech}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>

            {/* Timeline */}
            <div className="glass-card" style={{ borderRadius:'12px', padding:'14px', flex:1 }}>
              <SectionLabel color="var(--emerald)" label="Development Timeline" />
              <div style={{ position:'relative' }}>
                <div style={{ position:'absolute', left:'24px', top:0, bottom:0, width:'1px', background:'linear-gradient(180deg, rgba(34,211,238,0.3), transparent)' }} />
                <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                  {timeline.map((t,i)=>(
                    <div key={i} style={{ display:'flex', gap:'12px', alignItems:'flex-start' }}>
                      <div className="font-display" style={{ fontSize:'9px', color:'var(--text-muted)', width:'20px', flexShrink:0, paddingTop:'3px', textAlign:'right' }}>{t.phase}</div>
                      <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'var(--cyan)', boxShadow:'0 0 6px var(--cyan)', flexShrink:0, marginTop:'3px', zIndex:1 }} />
                      <div className="glass-card" style={{ flex:1, borderRadius:'8px', padding:'7px 10px' }}>
                        <div className="font-display" style={{ fontSize:'10px', fontWeight:700, color:'var(--text-primary)', marginBottom:'2px' }}>{t.title}</div>
                        <div style={{ fontFamily:'IBM Plex Mono', fontSize:'9px', color:'var(--text-muted)' }}>{t.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* GitHub */}
            <div className="glass-card" style={{ borderRadius:'12px', padding:'14px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'12px' }}>
              <div>
                <div className="font-display" style={{ fontSize:'11px', fontWeight:700, color:'var(--text-primary)', marginBottom:'3px' }}>View Source Code</div>
                <div style={{ fontFamily:'IBM Plex Mono', fontSize:'9px', color:'var(--text-muted)' }}>github.com/nmit-1nt22cs001/ISL_to_Speech</div>
              </div>
              <a
                href="https://github.com/nmit-1nt22cs001/ISL_to_Speech"
                target="_blank" rel="noopener noreferrer"
                className="btn-ghost font-display"
                style={{ padding:'7px 16px', borderRadius:'8px', fontSize:'10px', letterSpacing:'0.1em', fontWeight:700, textTransform:'uppercase', textDecoration:'none', whiteSpace:'nowrap' }}
              >
                GitHub →
              </a>
            </div>

            {/* Accuracy badge */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'6px' }}>
              {[{ v:'28+', l:'Signs' },{ v:'95%', l:'Accuracy' },{ v:'400', l:'Samples/sign' }].map((s,i)=>(
                <div key={i} className="glass-card" style={{ borderRadius:'10px', padding:'10px 6px', textAlign:'center' }}>
                  <div className="font-display glow-text" style={{ fontSize:'clamp(1rem,2vw,1.4rem)', fontWeight:900, color:'var(--cyan)' }}>{s.v}</div>
                  <div style={{ fontFamily:'IBM Plex Mono', fontSize:'9px', color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.08em', marginTop:'2px' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
