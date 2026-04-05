import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Navbar from '../components/Navbar'

export interface Lead {
  id: string
  nombre: string
  edad: number
  tratamiento: string
  whatsapp: string
  fecha: string
  estado: 'Nuevo' | 'Contactado' | 'Cita agendada' | 'Cerrado'
  clinica: string
}

const DEMO_LEADS: Lead[] = [
  { id: '1', nombre: 'María García', edad: 35, tratamiento: 'Botox', whatsapp: '1155551234', fecha: '2024-01-15', estado: 'Cerrado', clinica: 'default' },
  { id: '2', nombre: 'Laura Martínez', edad: 28, tratamiento: 'Ácido Hialurónico', whatsapp: '1155552345', fecha: '2024-01-16', estado: 'Cita agendada', clinica: 'default' },
  { id: '3', nombre: 'Sofía López', edad: 42, tratamiento: 'Lifting Facial', whatsapp: '1155553456', fecha: '2024-01-17', estado: 'Contactado', clinica: 'default' },
  { id: '4', nombre: 'Valentina Torres', edad: 31, tratamiento: 'Depilación Láser', whatsapp: '1155554567', fecha: '2024-01-18', estado: 'Nuevo', clinica: 'default' },
  { id: '5', nombre: 'Carolina Sánchez', edad: 38, tratamiento: 'Botox', whatsapp: '1155555678', fecha: '2024-01-19', estado: 'Cerrado', clinica: 'default' },
  { id: '6', nombre: 'Ana Rodríguez', edad: 45, tratamiento: 'Rinoplastia', whatsapp: '1155556789', fecha: '2024-01-20', estado: 'Cita agendada', clinica: 'default' },
  { id: '7', nombre: 'Lucía Fernández', edad: 26, tratamiento: 'Botox', whatsapp: '1155557890', fecha: '2024-01-21', estado: 'Contactado', clinica: 'default' },
  { id: '8', nombre: 'Martina Gómez', edad: 33, tratamiento: 'Ácido Hialurónico', whatsapp: '1155558901', fecha: '2024-01-22', estado: 'Nuevo', clinica: 'default' },
  { id: '9', nombre: 'Camila Díaz', edad: 29, tratamiento: 'Liposucción', whatsapp: '1155559012', fecha: '2024-01-23', estado: 'Cerrado', clinica: 'default' },
  { id: '10', nombre: 'Isabella Morales', edad: 37, tratamiento: 'Depilación Láser', whatsapp: '1155550123', fecha: '2024-01-24', estado: 'Cita agendada', clinica: 'default' },
  { id: '11', nombre: 'Florencia Ruiz', edad: 41, tratamiento: 'Lifting Facial', whatsapp: '1155551111', fecha: '2024-01-25', estado: 'Nuevo', clinica: 'default' },
  { id: '12', nombre: 'Natalia Castro', edad: 27, tratamiento: 'Botox', whatsapp: '1155552222', fecha: '2024-01-26', estado: 'Contactado', clinica: 'default' },
  { id: '13', nombre: 'Daniela Herrera', edad: 34, tratamiento: 'Ácido Hialurónico', whatsapp: '1155553333', fecha: '2024-01-27', estado: 'Cerrado', clinica: 'default' },
  { id: '14', nombre: 'Agustina Vargas', edad: 30, tratamiento: 'Rinoplastia', whatsapp: '1155554444', fecha: '2024-01-28', estado: 'Cita agendada', clinica: 'default' },
  { id: '15', nombre: 'Brenda Mendoza', edad: 36, tratamiento: 'Depilación Láser', whatsapp: '1155555555', fecha: '2024-01-29', estado: 'Nuevo', clinica: 'default' },
  { id: '16', nombre: 'Gabriela Ortiz', edad: 44, tratamiento: 'Botox', whatsapp: '1155556666', fecha: '2024-01-30', estado: 'Contactado', clinica: 'default' },
  { id: '17', nombre: 'Paula Ramos', edad: 32, tratamiento: 'Liposucción', whatsapp: '1155557777', fecha: '2024-01-31', estado: 'Cerrado', clinica: 'default' },
  { id: '18', nombre: 'Romina Silva', edad: 25, tratamiento: 'Ácido Hialurónico', whatsapp: '1155558888', fecha: '2024-02-01', estado: 'Nuevo', clinica: 'default' },
  { id: '19', nombre: 'Julieta Reyes', edad: 39, tratamiento: 'Lifting Facial', whatsapp: '1155559999', fecha: '2024-02-02', estado: 'Cita agendada', clinica: 'default' },
  { id: '20', nombre: 'Micaela Navarro', edad: 28, tratamiento: 'Botox', whatsapp: '1155550000', fecha: '2024-02-03', estado: 'Cerrado', clinica: 'default' },
  { id: '21', nombre: 'Estefanía Cruz', edad: 33, tratamiento: 'Depilación Láser', whatsapp: '1155551010', fecha: '2024-02-04', estado: 'Contactado', clinica: 'default' },
  { id: '22', nombre: 'Vanesa Medina', edad: 46, tratamiento: 'Rinoplastia', whatsapp: '1155552020', fecha: '2024-02-05', estado: 'Nuevo', clinica: 'default' },
]

const STATUS_CYCLE: Lead['estado'][] = ['Nuevo', 'Contactado', 'Cita agendada', 'Cerrado']

const badgeClass: Record<Lead['estado'], string> = {
  'Nuevo': 'badge badge-new',
  'Contactado': 'badge badge-contacted',
  'Cita agendada': 'badge badge-scheduled',
  'Cerrado': 'badge badge-closed',
}

function initLeads(): Lead[] {
  const stored = localStorage.getItem('clinicleads_leads')
  if (stored) {
    const parsed = JSON.parse(stored)
    if (parsed.length > 0) return parsed
  }
  localStorage.setItem('clinicleads_leads', JSON.stringify(DEMO_LEADS))
  return DEMO_LEADS
}

function StatCard({ label, value, icon, color }: { label: string; value: string | number; icon: string; color: string }) {
  return (
    <div style={{
      background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '1.5rem',
      boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', gap: '1rem',
    }}>
      <div style={{ width: 52, height: 52, borderRadius: '14px', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--dark)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: '0.82rem', color: 'var(--gray)', marginTop: '0.25rem', fontWeight: 500 }}>{label}</div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>(initLeads)
  const [filter, setFilter] = useState<string>('Todos')
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem('clinicleads_leads', JSON.stringify(leads))
  }, [leads])

  const cycleStatus = (id: string) => {
    setLeads(prev => prev.map(l => {
      if (l.id !== id) return l
      const idx = STATUS_CYCLE.indexOf(l.estado)
      return { ...l, estado: STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length] }
    }))
  }

  const filtered = leads.filter(l => {
    const matchFilter = filter === 'Todos' || l.estado === filter
    const matchSearch = l.nombre.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  const total = leads.length
  const calificados = leads.filter(l => l.estado !== 'Nuevo').length
  const citasAgendadas = leads.filter(l => l.estado === 'Cita agendada' || l.estado === 'Cerrado').length
  const cerrados = leads.filter(l => l.estado === 'Cerrado').length
  const tasa = total > 0 ? Math.round((cerrados / total) * 100) : 0

  // Chart data - group by week (simplified: group by first 4 date-buckets)
  const weekData = [
    { semana: 'Sem 1', leads: leads.filter(l => l.fecha >= '2024-01-01' && l.fecha <= '2024-01-14').length || 5 },
    { semana: 'Sem 2', leads: leads.filter(l => l.fecha >= '2024-01-15' && l.fecha <= '2024-01-21').length || 7 },
    { semana: 'Sem 3', leads: leads.filter(l => l.fecha >= '2024-01-22' && l.fecha <= '2024-01-28').length || 6 },
    { semana: 'Sem 4', leads: leads.filter(l => l.fecha >= '2024-01-29').length || 4 },
  ]

  const today = new Date().toLocaleDateString('es-AR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <div style={{ minHeight: '100vh', background: 'var(--light)' }}>
      <Navbar />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '2rem 1.25rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--dark)', fontFamily: 'var(--font-heading)', marginBottom: '0.25rem' }}>
              Dashboard — ClinicLeads
            </h1>
            <p style={{ color: 'var(--gray)', fontSize: '0.9rem', textTransform: 'capitalize' }}>{today}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/reporte" className="btn-outline" style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}>
              📊 Ver reporte
            </Link>
            <Link to="/formulario" className="btn-primary" style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}>
              + Nuevo lead
            </Link>
          </div>
        </div>

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          <StatCard label="Total leads este mes" value={total} icon="👥" color="rgba(0,102,204,0.1)" />
          <StatCard label="Leads calificados" value={calificados} icon="✅" color="rgba(0,191,166,0.1)" />
          <StatCard label="Citas agendadas" value={citasAgendadas} icon="📅" color="rgba(245,158,11,0.1)" />
          <StatCard label="Tasa de conversión" value={`${tasa}%`} icon="🎯" color="rgba(34,197,94,0.1)" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          {/* Chart */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '1.75rem', boxShadow: 'var(--shadow-md)' }}>
            <h2 style={{ fontSize: '1.1rem', color: 'var(--dark)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
              📈 Leads por semana
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weekData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f4f8" />
                <XAxis dataKey="semana" axisLine={false} tickLine={false} tick={{ fill: '#6b7a8d', fontSize: 13 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7a8d', fontSize: 13 }} />
                <Tooltip
                  contentStyle={{ background: 'white', border: 'none', borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }}
                  labelStyle={{ fontWeight: 600, color: '#1a2332' }}
                />
                <Bar dataKey="leads" fill="url(#gradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0066CC" />
                    <stop offset="100%" stopColor="#00BFA6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Leads table */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '1.75rem', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.1rem', color: 'var(--dark)', fontFamily: 'var(--font-heading)' }}>
                👤 Leads ({filtered.length})
              </h2>
              <input
                className="form-input"
                type="search"
                placeholder="🔍 Buscar por nombre..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ maxWidth: 260, padding: '0.5rem 1rem', fontSize: '0.9rem' }}
              />
            </div>

            {/* Filter tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              {['Todos', 'Nuevo', 'Contactado', 'Cita agendada', 'Cerrado'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    padding: '0.4rem 1rem', borderRadius: '50px', fontSize: '0.83rem', fontWeight: 600,
                    border: 'none', cursor: 'pointer', transition: 'var(--transition)',
                    background: filter === f ? 'var(--gradient)' : '#f0f4f8',
                    color: filter === f ? 'white' : 'var(--gray)',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f4f8' }}>
                    {['Lead', 'Tratamiento', 'WhatsApp', 'Fecha', 'Estado', 'Acción'].map(h => (
                      <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', color: 'var(--gray)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(lead => (
                    <tr key={lead.id} style={{ borderBottom: '1px solid #f0f4f8', transition: 'var(--transition)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLTableRowElement).style.background = '#f8fafc' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = 'transparent' }}
                    >
                      <td style={{ padding: '0.875rem 1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{
                            width: 36, height: 36, borderRadius: '50%', background: 'var(--gradient)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'white', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0,
                          }}>
                            {lead.nombre.charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, color: 'var(--dark)', whiteSpace: 'nowrap' }}>{lead.nombre}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--gray)' }}>{lead.edad} años</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '0.875rem 1rem', color: 'var(--dark)', whiteSpace: 'nowrap' }}>{lead.tratamiento}</td>
                      <td style={{ padding: '0.875rem 1rem', color: 'var(--gray)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>+54 {lead.whatsapp}</td>
                      <td style={{ padding: '0.875rem 1rem', color: 'var(--gray)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>{lead.fecha}</td>
                      <td style={{ padding: '0.875rem 1rem' }}>
                        <span
                          className={badgeClass[lead.estado]}
                          onClick={() => cycleStatus(lead.id)}
                          title="Click para cambiar estado"
                          style={{ whiteSpace: 'nowrap' }}
                        >
                          {lead.estado}
                        </span>
                      </td>
                      <td style={{ padding: '0.875rem 1rem' }}>
                        <a
                          href={`https://wa.me/54${lead.whatsapp}?text=${encodeURIComponent(`Hola ${lead.nombre.split(' ')[0]}! Soy de ClinicLeads. Vi que te interesa ${lead.tratamiento}. ¿Podemos coordinar una consulta?`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.375rem 0.875rem',
                            borderRadius: '50px', background: '#25D366', color: 'white',
                            fontSize: '0.78rem', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap',
                            transition: 'var(--transition)',
                          }}
                          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#1ebe5d' }}
                          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#25D366' }}
                        >
                          💬 WA
                        </a>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--gray)' }}>
                        No se encontraron leads
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
