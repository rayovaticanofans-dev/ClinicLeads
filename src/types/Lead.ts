export interface Lead {
  id: string
  nombre: string
  edad: number
  tratamiento: string
  whatsapp: string
  cuando?: string
  fecha: string
  estado: 'Nuevo' | 'Contactado' | 'Cita agendada' | 'Cerrado'
  clinica: string
}
