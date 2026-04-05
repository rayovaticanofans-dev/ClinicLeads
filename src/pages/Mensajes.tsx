import { useState } from 'react'
import Navbar from '../components/Navbar'

interface Message {
  title: string
  text: string
}

interface Category {
  id: string
  label: string
  icon: string
  messages: Message[]
}

const CATEGORIES: Category[] = [
  {
    id: 'vender',
    label: 'Para vender',
    icon: '💼',
    messages: [
      {
        title: 'Primer contacto',
        text: 'Hola, soy [nombre]. Estoy ayudando a clínicas estéticas de [ciudad] a conseguir 10-20 pacientes nuevos por mes. ¿Te gustaría saber cómo? Te mando info sin compromiso 🙏',
      },
      {
        title: 'Seguimiento',
        text: 'Hola [nombre], te escribí el [día] sobre el sistema de captación de pacientes. ¿Tuviste un momento para verlo? Me gustaría mostrarte resultados de clínicas similares a la tuya 📊',
      },
      {
        title: 'Cierre',
        text: 'Hola [nombre], tenemos 1 lugar disponible este mes para una nueva clínica en [ciudad]. ¿Arrancamos? Puedo mostrarte el sistema HOY y en 7 días ya tenés tus primeros leads 🚀',
      },
      {
        title: 'No responde',
        text: 'Hola [nombre] 👋 Entiendo que estás ocupado/a. Por si te sirve: esta semana conseguimos 8 leads nuevos para una clínica de Botox en [ciudad]. ¿Querés ver cómo?',
      },
    ],
  },
  {
    id: 'leads',
    label: 'Para leads',
    icon: '👥',
    messages: [
      {
        title: 'Primer contacto lead',
        text: 'Hola [nombre]! 😊 Vi que te interesa [tratamiento]. Soy de [clínica]. ¿Querés que te cuente cómo funciona el tratamiento y te hagamos una evaluación GRATIS sin compromiso?',
      },
      {
        title: 'Confirmar cita',
        text: 'Hola [nombre]! Te confirmo tu cita en [clínica] para el [fecha] a las [hora]. Si necesitás cambiar el horario, avisame 📅',
      },
      {
        title: 'Recordatorio',
        text: 'Hola [nombre]! 🌟 Te recuerdo que mañana tenés tu consulta en [clínica] a las [hora]. ¡Te esperamos! Si algo cambió, escribime.',
      },
      {
        title: 'No vino',
        text: 'Hola [nombre], vimos que no pudiste venir ayer. Entendemos que pasan cosas 🙏 ¿Querés que te busquemos otro horario? Tenemos disponibilidad esta semana.',
      },
    ],
  },
  {
    id: 'reporte',
    label: 'Reporte cliente',
    icon: '📊',
    messages: [
      {
        title: 'Reporte semanal',
        text: 'Hola [nombre]! Acá va tu reporte semanal 📊\n\n✅ Leads nuevos esta semana: [X]\n📅 Citas agendadas: [X]\n💰 Cierres: [X]\n\nEsta semana los leads más interesados fueron por [tratamiento]. La próxima semana seguimos con la misma estrategia + vamos a probar una nueva segmentación. ¡Vamos bien! 💪',
      },
      {
        title: 'Resumen mensual',
        text: 'Hola [nombre]! Acá va el resumen del mes 🗓️\n\n📈 Total leads: [X]\n📅 Citas agendadas: [X]\n✅ Pacientes cerrados: [X]\n💰 Inversión: $[X]\n🎯 ROI estimado: $[X]\n\nFue un mes muy bueno. El tratamiento más demandado fue [tratamiento]. Para el próximo mes podemos escalar la inversión en [canal] para conseguir más leads de ese segmento. ¿Renovamos? 🚀',
      },
    ],
  },
]

function MessageCard({ msg }: { msg: Message }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(msg.text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // Highlight [placeholders]
  const highlighted = msg.text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith('[') ? (
      <mark key={i} style={{ background: 'rgba(0,102,204,0.12)', color: 'var(--blue)', borderRadius: 4, padding: '0 2px', fontWeight: 600 }}>
        {part}
      </mark>
    ) : (
      <span key={i} style={{ whiteSpace: 'pre-line' }}>{part}</span>
    )
  )

  return (
    <div style={{
      background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '1.5rem',
      boxShadow: 'var(--shadow-sm)', border: '1px solid #e2e8f0', transition: 'var(--transition)',
    }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-md)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-sm)' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', gap: '1rem' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--dark)', fontFamily: 'var(--font-heading)' }}>
          {msg.title}
        </h3>
        <button
          onClick={handleCopy}
          style={{
            padding: '0.4rem 1rem', borderRadius: '50px', fontSize: '0.82rem', fontWeight: 600,
            border: 'none', cursor: 'pointer', transition: 'var(--transition)', flexShrink: 0,
            background: copied ? 'rgba(34,197,94,0.12)' : 'rgba(0,102,204,0.08)',
            color: copied ? '#16a34a' : 'var(--blue)',
          }}
        >
          {copied ? '¡Copiado! ✓' : 'Copiar'}
        </button>
      </div>
      <div style={{ fontSize: '0.9rem', color: 'var(--dark)', lineHeight: 1.7, padding: '1rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        {highlighted}
      </div>
      <p style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: 'var(--gray)' }}>
        💡 Reemplazá los textos en <mark style={{ background: 'rgba(0,102,204,0.12)', color: 'var(--blue)', borderRadius: 4, padding: '0 2px' }}>[corchetes]</mark> con los datos reales
      </p>
    </div>
  )
}

export default function Mensajes() {
  const [activeTab, setActiveTab] = useState('vender')
  const activeCategory = CATEGORIES.find(c => c.id === activeTab)!

  return (
    <div style={{ minHeight: '100vh', background: 'var(--light)' }}>
      <Navbar />
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '2.5rem 1.25rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <span className="section-tag">Herramientas</span>
          <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--dark)', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>
            Plantillas de mensajes
          </h1>
          <p style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>
            Mensajes listos para copiar y usar. Personalizá los campos en <strong>[corchetes]</strong>.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', background: 'var(--white)', padding: '0.375rem', borderRadius: '14px', boxShadow: 'var(--shadow-sm)', width: 'fit-content' }}>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveTab(c.id)}
              style={{
                padding: '0.625rem 1.25rem', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem',
                border: 'none', cursor: 'pointer', transition: 'var(--transition)',
                display: 'flex', alignItems: 'center', gap: '0.375rem',
                background: activeTab === c.id ? 'var(--gradient)' : 'transparent',
                color: activeTab === c.id ? 'white' : 'var(--gray)',
                boxShadow: activeTab === c.id ? 'var(--shadow-blue)' : 'none',
              }}
            >
              <span>{c.icon}</span>
              <span className="hide-mobile">{c.label}</span>
            </button>
          ))}
        </div>

        {/* Messages */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {activeCategory.messages.map((msg, i) => (
            <MessageCard key={i} msg={msg} />
          ))}
        </div>

        {/* Tips */}
        <div style={{
          marginTop: '2.5rem', background: 'linear-gradient(135deg, rgba(0,102,204,0.06), rgba(0,191,166,0.06))',
          borderRadius: 'var(--radius-md)', padding: '1.5rem', border: '1px solid rgba(0,102,204,0.12)',
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '0.875rem', fontFamily: 'var(--font-heading)' }}>
            💡 Tips de uso
          </h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              'Enviá siempre dentro de las primeras 2 horas de recibir el lead.',
              'Personalizá el nombre y tratamiento para mayor conversión.',
              'Si no responde en 24hs, enviá el mensaje de seguimiento.',
              'Usá los emojis, hacen el mensaje más personal y cercano.',
            ].map((t, i) => (
              <li key={i} style={{ fontSize: '0.88rem', color: 'var(--dark)', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ color: 'var(--teal)', fontWeight: 700, flexShrink: 0 }}>✓</span> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
