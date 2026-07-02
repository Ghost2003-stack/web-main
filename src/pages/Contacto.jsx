import React, { useState } from 'react'

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ text: '', isError: false })

  const validateNombre = (val) => {
    const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/
    return regex.test(val) && val.length >= 2 && val.length <= 80
  }

  const validateEmail = (val) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return regex.test(val) && val.length <= 254
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = {}

    if (!form.nombre.trim()) {
      newErrors.nombre = 'El campo Nombre es obligatorio.'
    } else if (!validateNombre(form.nombre.trim())) {
      newErrors.nombre = 'El nombre debe tener entre 2 y 80 caracteres (solo letras y espacios).'
    }

    if (!form.email.trim()) {
      newErrors.email = 'El campo Correo electrónico es obligatorio.'
    } else if (!validateEmail(form.email.trim())) {
      newErrors.email = 'Ingresa un correo electrónico válido.'
    }

    if (!form.mensaje.trim()) {
      newErrors.mensaje = 'El campo Mensaje es obligatorio.'
    } else if (form.mensaje.trim().length < 10) {
      newErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres.'
    } else if (form.mensaje.trim().length > 500) {
      newErrors.mensaje = 'El mensaje no debe exceder los 500 caracteres.'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setStatus({ text: 'Revisa los campos del formulario.', isError: true })
      return
    }

    const mensajes = JSON.parse(localStorage.getItem('gympro_messages') || '[]')
    mensajes.push({
      nombre: form.nombre.trim(),
      email: form.email.trim(),
      mensaje: form.mensaje.trim()
    })
    localStorage.setItem('gympro_messages', JSON.stringify(mensajes))
    
    setStatus({ text: '¡Gracias! Tu mensaje ha sido enviado correctamente.', isError: false })
    setForm({ nombre: '', email: '', mensaje: '' })
  }

  return (
    <main className="contact-page-container">
      <div className="contact-grid">
        {/* Info Column */}
        <section className="contact-info-col" aria-labelledby="contact-info-title">
          <h2 id="contact-info-title">Nuestra Sucursal</h2>
          <p className="contact-intro">Visítanos en nuestra tienda física o contáctanos a través de nuestros canales oficiales.</p>
          
          <div className="info-cards-list">
            <div className="info-card">
              <span className="info-icon" aria-hidden="true">📍</span>
              <div>
                <h3>Dirección</h3>
                <p>Calle Principal 123, Barrio Rosales, Bogotá, Colombia</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon" aria-hidden="true">📞</span>
              <div>
                <h3>Teléfono</h3>
                <p>+57 1 234 5678</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon" aria-hidden="true">✉️</span>
              <div>
                <h3>Correo Electrónico</h3>
                <p>soporte@supplementosgympro.com</p>
              </div>
            </div>

            <div className="info-card">
              <span className="info-icon" aria-hidden="true">🕒</span>
              <div>
                <h3>Horario de Atención</h3>
                <p>Lunes a Viernes: 8:00 AM - 8:00 PM</p>
                <p>Sábados: 9:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>

          <div className="map-simulator" aria-label="Mapa de ubicación simulado">
            <div className="map-content">
              <span className="map-pin" aria-hidden="true">📍</span>
              <p>Suplementos Gym Pro S.A.S</p>
              <small>Ubicación certificada por GPS</small>
            </div>
          </div>
        </section>

        {/* Form Column */}
        <section className="contact-form-col" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title">Envíanos un Mensaje</h2>
          <p className="contact-intro">¿Tienes alguna duda sobre nuestros productos o envíos? Escríbenos.</p>
          
          <form onSubmit={handleSubmit} id="contactForm" noValidate>
            <div className="form-group">
              <label htmlFor="contactName">Nombre completo</label>
              <input
                id="contactName"
                name="nombre"
                type="text"
                placeholder="Ej. Juan Pérez"
                value={form.nombre}
                onChange={handleChange}
                className={errors.nombre ? 'input-error' : ''}
                required
                maxLength={80}
              />
              {errors.nombre && <p className="error-message" style={{ fontSize: '13px', color: '#ff6b35', marginTop: '-15px', marginBottom: '15px' }}>{errors.nombre}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="contactEmail">Correo electrónico</label>
              <input
                id="contactEmail"
                name="email"
                type="email"
                placeholder="ejemplo@correo.com"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? 'input-error' : ''}
                required
                maxLength={254}
              />
              {errors.email && <p className="error-message" style={{ fontSize: '13px', color: '#ff6b35', marginTop: '-15px', marginBottom: '15px' }}>{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="contactMessageInput">Tu mensaje</label>
              <textarea
                id="contactMessageInput"
                name="mensaje"
                rows={5}
                placeholder="Escribe tu mensaje aquí..."
                value={form.mensaje}
                onChange={handleChange}
                className={errors.mensaje ? 'input-error' : ''}
                required
                maxLength={500}
              />
              {errors.mensaje && <p className="error-message" style={{ fontSize: '13px', color: '#ff6b35', marginTop: '-15px', marginBottom: '15px' }}>{errors.mensaje}</p>}
            </div>

            <button type="submit">Enviar Mensaje</button>
            
            {status.text && (
              <p id="contactMessage" className={`form-message ${status.isError ? 'error' : 'success'}`} role="status" aria-live="polite">
                {status.text}
              </p>
            )}
          </form>
        </section>
      </div>
    </main>
  )
}
