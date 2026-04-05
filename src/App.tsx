import { HashRouter, Routes, Route } from 'react-router-dom'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Landing from './pages/Landing'
import Formulario from './pages/Formulario'
import Dashboard from './pages/Dashboard'
import Mensajes from './pages/Mensajes'
import Reporte from './pages/Reporte'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/formulario" element={<Formulario />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mensajes" element={<Mensajes />} />
        <Route path="/reporte" element={<Reporte />} />
      </Routes>
      <FloatingWhatsApp />
    </HashRouter>
  )
}
