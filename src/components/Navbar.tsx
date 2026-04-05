import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/formulario', label: 'Formulario' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/mensajes', label: 'Mensajes' },
  { to: '/reporte', label: 'Reporte' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <nav className="navbar">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', color: 'var(--dark)' }}>
          <span style={{ background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Clinic
          </span>
          <span style={{ color: 'var(--dark)' }}>Leads</span>
        </Link>

        {/* Desktop links */}
        <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 500,
                color: pathname === l.to ? 'var(--blue)' : 'var(--gray)',
                background: pathname === l.to ? 'rgba(0,102,204,0.08)' : 'transparent',
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--blue)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = pathname === l.to ? 'var(--blue)' : 'var(--gray)' }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/5492604266139?text=Quiero%20empezar%20a%20recibir%20pacientes%20esta%20semana%20🏥"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem', marginLeft: '0.5rem' }}
          >
            Contactar
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="hide-desktop"
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '5px' }}
          aria-label="Menú"
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              style={{
                display: 'block', width: 24, height: 2, background: 'var(--dark)', borderRadius: 2,
                transition: 'var(--transition)',
                transform: open ? (i === 0 ? 'rotate(45deg) translate(5px, 5px)' : i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'scaleX(0)') : 'none',
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="hide-desktop"
          style={{ background: 'var(--white)', borderTop: '1px solid rgba(0,0,0,0.06)', padding: '1rem' }}
        >
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              style={{
                display: 'block', padding: '0.75rem 1rem', borderRadius: '8px',
                fontWeight: 500, color: pathname === l.to ? 'var(--blue)' : 'var(--dark)',
                background: pathname === l.to ? 'rgba(0,102,204,0.08)' : 'transparent',
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/5492604266139?text=Quiero%20empezar%20a%20recibir%20pacientes%20esta%20semana%20🏥"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ display: 'block', textAlign: 'center', marginTop: '0.75rem' }}
            onClick={() => setOpen(false)}
          >
            Contactar
          </a>
        </div>
      )}
    </nav>
  )
}
