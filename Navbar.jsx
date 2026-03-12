import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const NavItem = ({ to, children, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `font-display text-xs tracking-widest uppercase transition-all duration-200 pb-0.5 ${
        isActive ? 'nav-link-active' : 'hover:opacity-80'
      }`
    }
    style={({ isActive }) => ({ color: isActive ? 'var(--cyan)' : 'var(--text-muted)' })}
  >
    {children}
  </NavLink>
)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggle } = useTheme()

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, height: '56px',
      background: theme === 'dark' ? 'rgba(2,4,8,0.94)' : 'rgba(238,242,247,0.94)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border-subtle)',
      boxShadow: '0 2px 20px rgba(0,0,0,0.2)',
      transition: 'background 0.3s ease',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #0e7490, #22d3ee)',
              boxShadow: '0 0 14px rgba(34,211,238,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px'
            }}>🤟</div>
            <div style={{
              position: 'absolute', top: '-3px', right: '-3px',
              width: '10px', height: '10px', borderRadius: '50%',
              background: 'var(--emerald)', boxShadow: '0 0 6px var(--emerald)'
            }} className="status-dot-running" />
          </div>
          <div>
            <div className="font-display" style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-primary)' }}>
              ISL<span style={{ color: 'var(--cyan)' }}>.</span>SPEECH
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono', marginTop: '-1px' }}>
              v1.0 // NMIT
            </div>
          </div>
        </NavLink>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }} className="hidden md:flex">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/detection">Detection</NavItem>
          <NavItem to="/about">About</NavItem>
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* System status */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: '6px', fontSize: '10px', fontFamily: 'IBM Plex Mono', color: 'var(--text-muted)' }}>
            <div className="status-dot-running" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--emerald)' }} />
            ONLINE
          </div>

          {/* Theme toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <span style={{ fontSize: '12px' }}>🌙</span>
            <button className="theme-toggle" onClick={toggle} aria-label="Toggle theme">
              <div className="theme-toggle-thumb" />
            </button>
            <span style={{ fontSize: '12px' }}>☀️</span>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: '4px' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {[0,1,2].map(i => (
                <div key={i} style={{
                  width: '22px', height: '2px', background: 'currentColor', borderRadius: '1px',
                  transition: 'all 0.2s',
                  transform: menuOpen && i===0 ? 'rotate(45deg) translate(5px,5px)' :
                             menuOpen && i===2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
                  opacity: menuOpen && i===1 ? 0 : 1
                }} />
              ))}
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden" style={{
          borderTop: '1px solid var(--border-subtle)', padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '16px',
          background: theme === 'dark' ? 'rgba(2,4,8,0.98)' : 'rgba(238,242,247,0.98)'
        }}>
          <NavItem to="/"          onClick={() => setMenuOpen(false)}>Home</NavItem>
          <NavItem to="/detection" onClick={() => setMenuOpen(false)}>Detection</NavItem>
          <NavItem to="/about"     onClick={() => setMenuOpen(false)}>About</NavItem>
        </div>
      )}
    </nav>
  )
}
