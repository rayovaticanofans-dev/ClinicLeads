import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const WA_URL = 'https://wa.me/5492604266139?text=' + encodeURIComponent('Quiero empezar a recibir pacientes esta semana 🏥')

// ── Accordion item ──────────────────────────────────────────────────────────
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        background: 'var(--white)',
        border: '1px solid #e2e8f0',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem 1.5rem',
        cursor: 'pointer',
        transition: 'var(--transition)',
        boxShadow: open ? 'var(--shadow-md)' : 'none',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--dark)', fontFamily: 'var(--font-heading)' }}>{q}</span>
        <span style={{ fontSize: '1.5rem', color: 'var(--blue)', flexShrink: 0, transform: open ? 'rotate(45deg)' : 'none', transition: 'var(--transition)' }}>+</span>
      </div>
      {open && (
        <p style={{ marginTop: '0.875rem', color: 'var(--gray)', lineHeight: 1.7, fontSize: '0.95rem' }}>{a}</p>
      )}
    </div>
  )
}

// ── Pricing card ─────────────────────────────────────────────────────────────
function PricingCard({
  name, price, features, popular, cta
}: { name: string; price: string; features: string[]; popular?: boolean; cta: string }) {
  return (
    <div style={{
      background: popular ? 'var(--gradient)' : 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      padding: '2rem',
      boxShadow: popular ? '0 16px 48px rgba(0,102,204,0.35)' : 'var(--shadow-md)',
      border: popular ? 'none' : '1px solid #e2e8f0',
      position: 'relative',
      transform: popular ? 'scale(1.04)' : 'none',
      transition: 'var(--transition)',
    }}>
      {popular && (
        <div style={{
          position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
          background: '#ffb800', color: '#1a2332', padding: '0.35rem 1.25rem',
          borderRadius: '50px', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.05em',
          whiteSpace: 'nowrap',
        }}>
          ⭐ MÁS POPULAR
        </div>
      )}
      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: popular ? 'white' : 'var(--dark)', marginBottom: '0.5rem' }}>{name}</h3>
      <div style={{ fontSize: '2.5rem', fontWeight: 800, color: popular ? 'white' : 'var(--blue)', marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>
        {price}
        <span style={{ fontSize: '1rem', fontWeight: 500, opacity: 0.7 }}>/mes</span>
      </div>
      <ul style={{ listStyle: 'none', margin: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {features.map((f, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.92rem', color: popular ? 'rgba(255,255,255,0.9)' : 'var(--dark)' }}>
            <span style={{ color: popular ? 'white' : 'var(--teal)', fontWeight: 700, flexShrink: 0 }}>✓</span>
            {f}
          </li>
        ))}
      </ul>
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'block', textAlign: 'center', padding: '0.875rem',
          borderRadius: '50px', fontWeight: 700, fontSize: '0.95rem',
          background: popular ? 'rgba(255,255,255,0.2)' : 'var(--gradient)',
          color: 'white', border: popular ? '2px solid rgba(255,255,255,0.5)' : 'none',
          transition: 'var(--transition)', textDecoration: 'none',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.85' }}
        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
      >
        {cta}
      </a>
    </div>
  )
}

export default function Landing() {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #0066CC 50%, #00BFA6 100%)',
        minHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '5rem 0 4rem',
      }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 500, height: 500, background: 'rgba(0,191,166,0.18)', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-15%', left: '-8%', width: 600, height: 600, background: 'rgba(0,102,204,0.2)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="glass" style={{ display: 'inline-block', padding: '0.4rem 1.25rem', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>
            🔥 Ya ayudamos a 15+ clínicas este mes
          </div>

          <h1 style={{
            fontSize: 'clamp(2rem, 5.5vw, 3.75rem)', color: 'white', marginBottom: '1.25rem',
            fontFamily: 'var(--font-heading)', lineHeight: 1.1, maxWidth: 900, margin: '0 auto 1.25rem',
          }}>
            Llenamos tu agenda con{' '}
            <span style={{ background: 'linear-gradient(90deg, #00BFA6, #7fffd4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              pacientes por WhatsApp
            </span>
            {' '}en{' '}
            <span style={{ background: 'linear-gradient(90deg, #ffb800, #ff8c00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              7 días
            </span>
          </h1>

          <p style={{ fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', color: 'rgba(255,255,255,0.82)', maxWidth: 620, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Sin agencias. Sin contratos. Sin complicaciones. Solo resultados.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ fontSize: '1.05rem', padding: '1rem 2rem' }}>
              💬 Quiero llenar mi agenda →
            </a>
            <Link to="/dashboard" className="btn-secondary">
              Ver demo →
            </Link>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            {[
              { icon: '⭐', text: '98% satisfacción' },
              { icon: '🏥', text: '15+ clínicas' },
              { icon: '👥', text: '200+ pacientes' },
            ].map(b => (
              <div key={b.text} className="glass" style={{ padding: '0.625rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white', fontSize: '0.9rem', fontWeight: 600 }}>
                <span>{b.icon}</span> {b.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAIN SECTION ─────────────────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-tag">¿Te suena familiar?</span>
          <h2 className="section-heading">Tu clínica pierde dinero cada día sin pacientes nuevos</h2>
          <p className="section-subheading" style={{ marginBottom: '3rem' }}>
            Cada hora vacía en tu agenda es dinero que no vuelve. Y tu competencia ya está captando esos pacientes.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
            {[
              { icon: '😰', title: 'Horarios vacíos = dinero perdido', desc: 'Cada turno que no se llena son $X que perdés. Multiplicá eso por un mes.' },
              { icon: '💸', title: 'Publicidad que no devuelve', desc: 'Agencias que cobran fortunas, ads que no convierten, likes que no pagan tus cuentas.' },
              { icon: '🤝', title: 'Esperando que alguien te recomiende', desc: 'El boca a boca funciona, pero no podés construir un negocio esperando. Necesitás flujo constante.' },
            ].map(p => (
              <div key={p.title} className="card" style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{p.icon}</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--dark)' }}>{p.title}</h3>
                <p style={{ color: 'var(--gray)', fontSize: '0.92rem', lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ background: 'linear-gradient(135deg, rgba(0,102,204,0.06), rgba(0,191,166,0.06))', borderRadius: 'var(--radius-md)', padding: '1.25rem 2rem', display: 'inline-block' }}>
            <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--dark)', fontFamily: 'var(--font-heading)' }}>
              Hay una solución simple. Y funciona en menos de 7 días. <span style={{ color: 'var(--blue)' }}>👇</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #f0f7ff, #e8faf7)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-tag">El proceso</span>
          <h2 className="section-heading">¿Cómo funciona?</h2>
          <p className="section-subheading" style={{ marginBottom: '3.5rem' }}>
            No es magia. Es un sistema que ya funciona en 15+ clínicas.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              { num: '01', title: 'Captamos', desc: 'Encontramos personas en tu zona que QUIEREN hacerse un tratamiento estético. Ellas levantan la mano, no las perseguimos.' },
              { num: '02', title: 'Filtramos', desc: 'Descartamos curiosos. Solo te pasamos gente que puede pagar, quiere agendar, y está lista para decidir.' },
              { num: '03', title: 'Cerrás', desc: 'Recibís el paciente en tu WhatsApp listo para agendar. Vos solo hacés lo que mejor sabés: atenderlo.' },
            ].map((s, i) => (
              <div key={s.num} style={{ position: 'relative' }}>
                <div style={{
                  background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '2.5rem 2rem',
                  boxShadow: 'var(--shadow-md)', textAlign: 'left', position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute', top: -10, right: -10, fontSize: '6rem', fontWeight: 900,
                    color: 'rgba(0,102,204,0.05)', fontFamily: 'var(--font-heading)', lineHeight: 1, pointerEvents: 'none',
                  }}>{s.num}</div>
                  <div style={{
                    width: 48, height: 48, background: 'var(--gradient)', borderRadius: '12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 800, fontSize: '1.1rem', marginBottom: '1.25rem',
                    fontFamily: 'var(--font-heading)',
                  }}>{i + 1}</div>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--dark)', marginBottom: '0.75rem' }}>{s.title}</h3>
                  <p style={{ color: 'var(--gray)', lineHeight: 1.7, fontSize: '0.95rem' }}>{s.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hide-mobile" style={{
                    position: 'absolute', top: '50%', right: '-1.25rem', transform: 'translateY(-50%)',
                    fontSize: '1.5rem', color: 'var(--blue)', zIndex: 2,
                  }}>→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS / SOCIAL PROOF ───────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
            {[
              { num: '+200', label: 'Pacientes generados' },
              { num: '15+', label: 'Clínicas confían en nosotros' },
              { num: '98%', label: 'Satisfacción' },
              { num: '30 días', label: 'Para ver resultados' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center', padding: '2rem 1rem', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, rgba(0,102,204,0.04), rgba(0,191,166,0.04))', border: '1px solid rgba(0,102,204,0.1)' }}>
                <div style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)', fontWeight: 800, fontFamily: 'var(--font-heading)', background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1.1 }}>{s.num}</div>
                <p style={{ marginTop: '0.5rem', color: 'var(--gray)', fontSize: '0.9rem', fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag">Testimonios</span>
            <h2 className="section-heading">Lo que dicen nuestros clientes</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {[
              { quote: 'En 5 días ya tenía 8 consultas agendadas. Nunca vi algo así.', name: 'Dra. María González', clinic: 'Clínica Estética Buenos Aires', stars: 5 },
              { quote: 'Dejé la agencia de marketing y contraté esto. Mejor decisión del año.', name: 'Dr. Carlos Ruiz', clinic: 'Centro Médico Palermo', stars: 5 },
              { quote: 'Pasé de 3 pacientes por semana a 12. Y sin hacer nada diferente.', name: 'Andrea López', clinic: 'BeautyMed Córdoba', stars: 5 },
            ].map(t => (
              <div key={t.name} className="card" style={{ textAlign: 'left' }}>
                <div style={{ marginBottom: '1rem', color: '#ffb800', fontSize: '1.1rem' }}>{'★'.repeat(t.stars)}</div>
                <p style={{ fontSize: '1.05rem', color: 'var(--dark)', lineHeight: 1.7, marginBottom: '1.25rem', fontStyle: 'italic' }}>
                  "{t.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%', background: 'var(--gradient)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 700, fontSize: '1rem', flexShrink: 0,
                  }}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--dark)' }}>{t.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>{t.clinic}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0a2a4a 100%)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-tag" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>Planes</span>
          <h2 className="section-heading" style={{ color: 'white' }}>Elegí tu plan</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 500, margin: '0 auto 3rem', lineHeight: 1.7 }}>
            Sin contrato. Sin permanencia. Si no funciona, te devolvemos el dinero.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            <PricingCard
              name="Básico"
              price="$1.000"
              features={['10-15 leads/mes', 'Formulario de captación', 'Dashboard básico', 'Soporte WhatsApp']}
              cta="Empezar ahora"
            />
            <PricingCard
              name="Profesional"
              price="$2.500"
              features={['20-30 leads/mes', 'Citas agendadas', 'Dashboard completo', 'Closer dedicado', 'Reportes semanales']}
              popular
              cta="Quiero este plan"
            />
            <PricingCard
              name="Premium"
              price="$5.000"
              features={['Leads ilimitados', 'Closer exclusivo', 'Sistema completo', 'Integración CRM', 'Soporte 24/7']}
              cta="Contactar ahora"
            />
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-tag">FAQ</span>
            <h2 className="section-heading">Preguntas frecuentes</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <FAQItem
              q="¿En cuánto tiempo veo resultados?"
              a="En los primeros 7-15 días ya empezás a recibir leads. En 30 días tenés el flujo completo funcionando."
            />
            <FAQItem
              q="¿Los leads son reales?"
              a="Sí. Son personas que completaron un formulario interesadas en un tratamiento específico. No compramos listas ni usamos bases de datos frías."
            />
            <FAQItem
              q="¿Necesito hacer algo yo?"
              a="Solo recibir los contactos y dar seguimiento. Nosotros hacemos todo lo demás: anuncios, formularios, filtrado y primer contacto."
            />
            <FAQItem
              q="¿Funciona para cualquier clínica?"
              a="Sí, funciona para clínicas de Botox, lifting, depilación, rinoplastia, o cualquier tratamiento estético. Adaptamos la estrategia a tu especialidad."
            />
            <FAQItem
              q="¿Qué pasa si no obtengo resultados?"
              a="Tenemos garantía de resultados. Si no llegamos al mínimo prometido en 30 días, te devolvemos el dinero. Sin preguntas."
            />
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #0066CC, #00BFA6)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
            Tu competencia ya está llenando su agenda. ¿Y vos?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.15rem', maxWidth: 560, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Empezá esta semana. Los primeros pacientes llegan en 7 días.
          </p>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ fontSize: '1.15rem', padding: '1.1rem 3rem' }}>
            💬 Empezar ahora por WhatsApp
          </a>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer style={{ background: '#0a1628', color: 'rgba(255,255,255,0.7)', padding: '3rem 0 2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.35rem', color: 'white', marginBottom: '0.75rem' }}>
                <span style={{ background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Clinic</span>Leads
              </div>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
                Llenamos agendas de clínicas estéticas con pacientes reales. Todos los días.
              </p>
            </div>
            <div>
              <h4 style={{ color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Navegación</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  { to: '/', label: 'Inicio' },
                  { to: '/formulario', label: 'Formulario demo' },
                  { to: '/dashboard', label: 'Dashboard' },
                  { to: '/mensajes', label: 'Mensajes' },
                ].map(l => (
                  <Link key={l.to} to={l.to} style={{ fontSize: '0.9rem', transition: 'var(--transition)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'white' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.7)' }}
                  >{l.label}</Link>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Contacto</h4>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.9rem', color: '#25D366', fontWeight: 600 }}>
                💬 WhatsApp: +54 9 260 426-6139
              </a>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} ClinicLeads. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
