import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import Navbar from '../components/Navbar'
import type { Lead } from '../types/Lead'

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

const CHART_COLORS = ['#0066CC', '#00BFA6', '#ffb800', '#ef4444', '#8b5cf6', '#f59e0b']

function getMonthYear() {
  return new Date().toLocaleDateString('es-AR', { month: 'long', year: 'numeric' })
}

export default function Reporte() {
  const [leads, setLeads] = useState<Lead[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('clinicleads_leads')
    if (stored) {
      const parsed = JSON.parse(stored)
      setLeads(parsed.length > 0 ? parsed : DEMO_LEADS)
    } else {
      setLeads(DEMO_LEADS)
    }
  }, [])

  const total = leads.length
  const citasAgendadas = leads.filter(l => l.estado === 'Cita agendada' || l.estado === 'Cerrado').length
  const cerrados = leads.filter(l => l.estado === 'Cerrado').length
  const tasa = total > 0 ? Math.round((cerrados / total) * 100) : 0

  // Weekly data
  const weekData = [
    { semana: 'Sem 1', leads: leads.filter(l => l.fecha >= '2024-01-01' && l.fecha <= '2024-01-14').length || 5 },
    { semana: 'Sem 2', leads: leads.filter(l => l.fecha >= '2024-01-15' && l.fecha <= '2024-01-21').length || 7 },
    { semana: 'Sem 3', leads: leads.filter(l => l.fecha >= '2024-01-22' && l.fecha <= '2024-01-28').length || 6 },
    { semana: 'Sem 4', leads: leads.filter(l => l.fecha >= '2024-01-29').length || 4 },
  ]

  // Treatment distribution for pie chart
  const treatmentMap: Record<string, number> = {}
  leads.forEach(l => { treatmentMap[l.tratamiento] = (treatmentMap[l.tratamiento] || 0) + 1 })
  const pieData = Object.entries(treatmentMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)

  // Top treatments table
  const topTreatments = pieData.slice(0, 5)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--light)' }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.25rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }} className="no-print">
          <div>
            <span className="section-tag">Reporte</span>
            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--dark)', fontFamily: 'var(--font-heading)' }}>
              Reporte Mensual — {getMonthYear()}
            </h1>
          </div>
          <button
            onClick={() => window.print()}
            className="btn-outline"
            style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}
          >
            🖨️ Imprimir / Exportar
          </button>
        </div>

        {/* Print header (only shows when printing) */}
        <div style={{ display: 'none' }} className="print-only">
          <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>ClinicLeads — Reporte Mensual</h1>
          <p style={{ textAlign: 'center', color: 'var(--gray)' }}>{getMonthYear()}</p>
        </div>

        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          {[
            { icon: '👥', label: 'Leads generados', value: total, color: 'rgba(0,102,204,0.1)' },
            { icon: '📅', label: 'Citas agendadas', value: citasAgendadas, color: 'rgba(0,191,166,0.1)' },
            { icon: '🎯', label: 'Tasa de conversión', value: `${tasa}%`, color: 'rgba(245,158,11,0.1)' },
            { icon: '💰', label: 'Inversión', value: '$2.500', color: 'rgba(139,92,246,0.1)' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '1.5rem',
              boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', gap: '1rem',
            }}>
              <div style={{ width: 48, height: 48, borderRadius: '12px', background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.35rem', flexShrink: 0 }}>
                {s.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--dark)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray)', marginTop: '0.25rem', fontWeight: 500 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {/* Bar chart */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '1.75rem', boxShadow: 'var(--shadow-md)' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
              📈 Leads por semana
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weekData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f4f8" />
                <XAxis dataKey="semana" axisLine={false} tickLine={false} tick={{ fill: '#6b7a8d', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7a8d', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'white', border: 'none', borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }} />
                <Bar dataKey="leads" fill="url(#rGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="rGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0066CC" />
                    <stop offset="100%" stopColor="#00BFA6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '1.75rem', boxShadow: 'var(--shadow-md)' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
              🍩 Leads por tratamiento
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'white', border: 'none', borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }} />
                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: '0.8rem' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top treatments table */}
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '1.75rem', boxShadow: 'var(--shadow-md)', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>
            🏆 Top tratamientos
          </h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f0f4f8' }}>
                {['#', 'Tratamiento', 'Leads', '% del total'].map(h => (
                  <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', color: 'var(--gray)', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topTreatments.map((t, i) => (
                <tr key={t.name} style={{ borderBottom: '1px solid #f0f4f8' }}>
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: CHART_COLORS[i % CHART_COLORS.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.8rem' }}>
                      {i + 1}
                    </div>
                  </td>
                  <td style={{ padding: '0.875rem 1rem', fontWeight: 600, color: 'var(--dark)' }}>{t.name}</td>
                  <td style={{ padding: '0.875rem 1rem', color: 'var(--dark)' }}>{t.value}</td>
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ flex: 1, height: 8, background: '#f0f4f8', borderRadius: 4, overflow: 'hidden', maxWidth: 140 }}>
                        <div style={{ width: `${Math.round((t.value / total) * 100)}%`, height: '100%', background: CHART_COLORS[i % CHART_COLORS.length], borderRadius: 4, transition: 'width 0.5s ease' }} />
                      </div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--gray)', minWidth: 36 }}>{Math.round((t.value / total) * 100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA section */}
        <div style={{
          background: 'var(--gradient)', borderRadius: 'var(--radius-lg)', padding: '2.5rem 2rem',
          textAlign: 'center', boxShadow: 'var(--shadow-blue)',
        }} className="no-print">
          <h2 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
            ¿Querés seguir creciendo?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '1.75rem', fontSize: '1rem', maxWidth: 480, margin: '0 auto 1.75rem' }}>
            Renovemos para el próximo mes y seguimos llenando tu agenda con pacientes nuevos.
          </p>
          <a
            href="https://wa.me/5491112345678?text=Hola!%20Quiero%20renovar%20para%20el%20pr%C3%B3ximo%20mes%20con%20ClinicLeads%20🚀"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            💬 Renovar ahora
          </a>
        </div>
      </div>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
        }
      `}</style>
    </div>
  )
}
