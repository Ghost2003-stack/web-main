import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Suplementos from './pages/SuplementosGymPro'
import Registro from './pages/Registro'
import Carrito from './pages/Carrito'
import Contacto from './pages/Contacto'
import Admin from './pages/Admin'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="main-content-area">
        <Routes>
          <Route path="/" element={<Suplementos />} />
          <Route path="/productos" element={<Suplementos />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
