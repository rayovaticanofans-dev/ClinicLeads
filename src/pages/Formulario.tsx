import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'

interface Lead {
  id: string
  nombre: string
  edad: number
  tratamiento: string
  whatsapp: string
  cuando: string
  fecha: string
  estado: string
  clinica: string
}

const TRATAMIENTOS = [
  'Botox',
  'Ácido Hialurónico',
  'Liposucción',
  'Rinoplastia',
  'Lifting Facial',
  'Depilación Láser',
  'Otro',
]

const CUANDO_OPTIONS = [
  'Lo antes posible',
  'En los próximos 30 días',
  'En 1-3 meses',
  'Solo estoy explorando',
]

export default function Formulario() {
  const [searchParams] = useSearchParams()
  const clinica = searchParams.get('clinica') || 'default'

  const [form, setForm] = useState({
    nombre: '',
    edad: '',
    tratamiento: '',
    whatsapp: '',
    cuando: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio'
    if (!form.edad || Number(form.edad) < 16 || Number(form.edad) > 99) e.edad = 'Ingresá una edad válida (16-99)'
    if (!form.tratamiento) e.tratamiento = 'Seleccioná un tratamiento'
    if (!form.whatsapp.trim() || form.whatsapp.replace(/\D/g, '').length < 7) e.whatsapp = 'Ingresá un número válido'
    if (!form.cuando) e.cuando = 'Seleccioná una opción'
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setLoading(true)
    setTimeout(() => {
      const lead: Lead = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        nombre: form.nombre.trim(),
        edad: Number(form.edad),
        tratamiento: form.tratamiento,
        whatsapp: form.whatsapp.replace(/\D/g, ''),
        cuando: form.cuando,
        fecha: new Date().toISOString().slice(0, 10),
        estado: 'Nuevo',
        clinica,
      }
      const existing: Lead[] = JSON.parse(localStorage.getItem('clinicleads_leads') || '[]')
      localStorage.setItem('clinicleads_leads', JSON.stringify([...existing, lead]))
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  if (submitted) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--light)' }}>
        <Navbar />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 70px)', padding: '2rem' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '3rem 2.5rem', textAlign: 'center', maxWidth: 480, width: '100%', boxShadow: 'var(--shadow-lg)', animation: 'fadeIn 0.6s ease' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--dark)', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
              ¡Gracias, {form.nombre.split(' ')[0]}!
            </h2>
            <p style={{ color: 'var(--gray)', lineHeight: 1.7, marginBottom: '2rem', fontSize: '1.05rem' }}>
              Recibimos tu solicitud. Te contactaremos por WhatsApp en las próximas <strong>2 horas</strong>.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', padding: '1.25rem', background: 'linear-gradient(135deg, rgba(0,102,204,0.06), rgba(0,191,166,0.06))', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--dark)' }}>
                <span style={{ fontSize: '1.25rem' }}>✅</span> Solicitud registrada correctamente
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--dark)' }}>
                <span style={{ fontSize: '1.25rem' }}>💬</span> Contacto en las próximas 2 horas
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--dark)' }}>
                <span style={{ fontSize: '1.25rem' }}>🎁</span> Consulta inicial sin costo
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--light)' }}>
      <Navbar />
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '3rem 1rem', minHeight: 'calc(100vh - 70px)' }}>
        <div style={{ width: '100%', maxWidth: 520 }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🏥</div>
            <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: 'var(--dark)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
              ¡Conseguí tu consulta gratis!
            </h1>
            <p style={{ color: 'var(--gray)', fontSize: '1rem' }}>
              Completá el formulario y te contactamos en 2 horas
            </p>
          </div>

          {/* Form card */}
          <form
            onSubmit={handleSubmit}
            style={{
              background: 'var(--white)', borderRadius: 'var(--radius-lg)',
              padding: '2.25rem', boxShadow: 'var(--shadow-lg)',
              display: 'flex', flexDirection: 'column', gap: '1.25rem',
            }}
          >
            {/* Nombre */}
            <div className="form-group">
              <label className="form-label">Nombre completo *</label>
              <input
                className="form-input"
                type="text"
                placeholder="Tu nombre y apellido"
                value={form.nombre}
                onChange={e => { setForm({ ...form, nombre: e.target.value }); setErrors({ ...errors, nombre: '' }) }}
              />
              {errors.nombre && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.nombre}</span>}
            </div>

            {/* Edad */}
            <div className="form-group">
              <label className="form-label">Edad *</label>
              <input
                className="form-input"
                type="number"
                placeholder="Tu edad"
                min={16}
                max={99}
                value={form.edad}
                onChange={e => { setForm({ ...form, edad: e.target.value }); setErrors({ ...errors, edad: '' }) }}
              />
              {errors.edad && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.edad}</span>}
            </div>

            {/* Tratamiento */}
            <div className="form-group">
              <label className="form-label">Tratamiento de interés *</label>
              <select
                className="form-input"
                value={form.tratamiento}
                onChange={e => { setForm({ ...form, tratamiento: e.target.value }); setErrors({ ...errors, tratamiento: '' }) }}
                style={{ cursor: 'pointer' }}
              >
                <option value="">Seleccioná un tratamiento</option>
                {TRATAMIENTOS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.tratamiento && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.tratamiento}</span>}
            </div>

            {/* WhatsApp */}
            <div className="form-group">
              <label className="form-label">Número de WhatsApp *</label>
              <input
                className="form-input"
                type="tel"
                placeholder="Ej: 1155551234"
                value={form.whatsapp}
                onChange={e => { setForm({ ...form, whatsapp: e.target.value }); setErrors({ ...errors, whatsapp: '' }) }}
              />
              {errors.whatsapp && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.whatsapp}</span>}
            </div>

            {/* Cuándo */}
            <div className="form-group">
              <label className="form-label">¿Cuándo te gustaría comenzar? *</label>
              <select
                className="form-input"
                value={form.cuando}
                onChange={e => { setForm({ ...form, cuando: e.target.value }); setErrors({ ...errors, cuando: '' }) }}
                style={{ cursor: 'pointer' }}
              >
                <option value="">Seleccioná una opción</option>
                {CUANDO_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
              {errors.cuando && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.cuando}</span>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '1.1rem', borderRadius: '50px', fontWeight: 700, fontSize: '1.05rem',
                background: loading ? '#a0aec0' : 'var(--gradient)', color: 'white',
                border: 'none', cursor: loading ? 'not-allowed' : 'pointer', transition: 'var(--transition)',
                marginTop: '0.5rem', boxShadow: loading ? 'none' : 'var(--shadow-blue)',
              }}
            >
              {loading ? '⏳ Enviando...' : '🎉 ¡Quiero mi consulta gratis!'}
            </button>
          </form>

          {/* Trust badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            {[
              { icon: '🔒', text: 'Datos seguros' },
              { icon: '⚡', text: 'Respuesta en 2hs' },
              { icon: '✅', text: 'Sin compromiso' },
            ].map(b => (
              <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--gray)', fontWeight: 500 }}>
                <span>{b.icon}</span> {b.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
