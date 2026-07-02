import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Registro() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('registro') // 'registro' | 'login'

  // Register Form State
  const [regForm, setRegForm] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [regErrors, setRegErrors] = useState({})
  const [regStatus, setRegStatus] = useState({ text: '', isError: false })

  // Login Form State
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  })
  const [loginErrors, setLoginErrors] = useState({})
  const [loginStatus, setLoginStatus] = useState({ text: '', isError: false })

  // Validation functions
  const validateNombre = (val) => {
    const regex = /^[a-zA-ZÀ-ÿ\s'-]+$/
    return regex.test(val) && val.length >= 2 && val.length <= 80
  }

  const validateEmail = (val) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return regex.test(val) && val.length <= 254
  }

  const validatePassword = (val) => {
    const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/
    return regex.test(val) && val.length <= 128
  }

  const handleRegChange = (e) => {
    const { name, value } = e.target
    setRegForm(prev => ({ ...prev, [name]: value }))
    if (regErrors[name]) {
      setRegErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleLoginChange = (e) => {
    const { name, value } = e.target
    setLoginForm(prev => ({ ...prev, [name]: value }))
    if (loginErrors[name]) {
      setLoginErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleRegSubmit = (e) => {
    e.preventDefault()
    const errors = {}

    if (!regForm.nombre.trim()) {
      errors.nombre = 'El campo Nombre es obligatorio.'
    } else if (!validateNombre(regForm.nombre.trim())) {
      errors.nombre = 'El nombre debe tener entre 2 y 80 caracteres y solo letras, espacios o apóstrofes.'
    }

    if (!regForm.email.trim()) {
      errors.email = 'El campo Email es obligatorio.'
    } else if (!validateEmail(regForm.email.trim())) {
      errors.email = 'Ingresa un email válido (ej. usuario@dominio.com).'
    }

    if (!regForm.password) {
      errors.password = 'El campo Contraseña es obligatorio.'
    } else if (!validatePassword(regForm.password)) {
      errors.password = 'La contraseña debe tener al menos 8 caracteres, incluir mayúscula, minúscula, número y símbolo especial.'
    }

    if (!regForm.confirmPassword) {
      errors.confirmPassword = 'El campo Confirmar contraseña es obligatorio.'
    } else if (regForm.password !== regForm.confirmPassword) {
      errors.confirmPassword = 'Las contraseñas no coinciden.'
    }

    if (Object.keys(errors).length > 0) {
      setRegErrors(errors)
      setRegStatus({ text: 'Revisa los campos del formulario.', isError: true })
      return
    }

    const allUsers = JSON.parse(localStorage.getItem('gympro_all_users') || '[]')
    
    if (allUsers.some(u => u.email.toLowerCase() === regForm.email.trim().toLowerCase())) {
      setRegStatus({ text: 'Este correo electrónico ya está registrado.', isError: true })
      return
    }

    const newUser = {
      nombre: regForm.nombre.trim(),
      email: regForm.email.trim().toLowerCase(),
      password: regForm.password
    }

    allUsers.push(newUser)
    localStorage.setItem('gympro_all_users', JSON.stringify(allUsers))
    localStorage.setItem('gympro_usuario', JSON.stringify(newUser))

    setRegStatus({ text: 'Registro exitoso. Redirigiendo a la tienda...', isError: false })
    
    setTimeout(() => {
      navigate(`/productos?welcome=${encodeURIComponent(newUser.nombre)}`)
    }, 1000)
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    const errors = {}

    if (!loginForm.email.trim()) {
      errors.email = 'El campo Email es obligatorio.'
    } else if (!validateEmail(loginForm.email.trim())) {
      errors.email = 'Ingresa un email válido.'
    }

    if (!loginForm.password) {
      errors.password = 'El campo Contraseña es obligatorio.'
    }

    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors)
      setLoginStatus({ text: 'Revisa los campos del formulario.', isError: true })
      return
    }

    const allUsers = JSON.parse(localStorage.getItem('gympro_all_users') || '[]')
    const user = allUsers.find(u => u.email.toLowerCase() === loginForm.email.trim().toLowerCase() && u.password === loginForm.password)

    if (!user) {
      setLoginStatus({ text: 'Usuario o contraseña incorrectos.', isError: true })
      return
    }

    localStorage.setItem('gympro_usuario', JSON.stringify(user))
    setLoginStatus({ text: `Bienvenido de nuevo, ${user.nombre}. Redirigiendo...`, isError: false })

    setTimeout(() => {
      navigate(`/productos?welcome=${encodeURIComponent(user.nombre)}`)
    }, 1000)
  }

  return (
    <main>
      <div className="form-tabs" role="tablist" aria-label="Selector de formulario">
        <button
          type="button"
          id="tabRegistro"
          className={`tab-button ${activeTab === 'registro' ? 'active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'registro'}
          aria-controls="registro-section"
          onClick={() => setActiveTab('registro')}
        >
          Registrarse
        </button>
        <button
          type="button"
          id="tabLogin"
          className={`tab-button ${activeTab === 'login' ? 'active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'login'}
          aria-controls="login-section"
          onClick={() => setActiveTab('login')}
        >
          Iniciar sesión
        </button>
      </div>

      {activeTab === 'registro' && (
        <section id="registro-section" role="tabpanel" aria-labelledby="registro-title" className="form-section active">
          <form id="registroForm" noValidate onSubmit={handleRegSubmit}>
            <h2 id="registro-title">Registro de Usuario</h2>
            <p className="intro">Completa tus datos para inscribirte de forma segura y acceder a la plataforma.</p>
            <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
              <legend style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', border: 0 }}>Información personal</legend>
              <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  placeholder="Nombre Completo"
                  required
                  maxLength="80"
                  autoComplete="name"
                  value={regForm.nombre}
                  onChange={handleRegChange}
                  className={regErrors.nombre ? 'input-error' : ''}
                />
                {regErrors.nombre && <p className="error" style={{ fontSize: '13px', marginTop: '-15px', marginBottom: '15px' }}>{regErrors.nombre}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="email">Correo electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Correo Electrónico"
                  required
                  maxLength="254"
                  autoComplete="email"
                  value={regForm.email}
                  onChange={handleRegChange}
                  className={regErrors.email ? 'input-error' : ''}
                />
                {regErrors.email && <p className="error" style={{ fontSize: '13px', marginTop: '-15px', marginBottom: '15px' }}>{regErrors.email}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="password">Contraseña</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Contraseña"
                  required
                  maxLength="128"
                  autoComplete="new-password"
                  value={regForm.password}
                  onChange={handleRegChange}
                  className={regErrors.password ? 'input-error' : ''}
                />
                {regErrors.password && <p className="error" style={{ fontSize: '13px', marginTop: '-15px', marginBottom: '15px' }}>{regErrors.password}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirmar contraseña</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirmar contraseña"
                  required
                  maxLength="128"
                  autoComplete="new-password"
                  value={regForm.confirmPassword}
                  onChange={handleRegChange}
                  className={regErrors.confirmPassword ? 'input-error' : ''}
                />
                {regErrors.confirmPassword && <p className="error" style={{ fontSize: '13px', marginTop: '-15px', marginBottom: '15px' }}>{regErrors.confirmPassword}</p>}
              </div>
            </fieldset>
            <button type="submit">Registrarse</button>
            {regStatus.text && (
              <p id="mensaje" className={`form-message ${regStatus.isError ? 'error' : 'success'}`} role="status" aria-live="polite">
                {regStatus.text}
              </p>
            )}
          </form>
        </section>
      )}

      {activeTab === 'login' && (
        <section id="login-section" role="tabpanel" aria-labelledby="login-title" className="form-section active">
          <form id="loginForm" noValidate onSubmit={handleLoginSubmit}>
            <h2 id="login-title">Iniciar sesión</h2>
            <p className="intro">Ingresa tus datos si ya tienes una cuenta registrada en Gym Pro.</p>
            <div className="form-group">
              <label htmlFor="loginEmail">Correo electrónico</label>
              <input
                type="email"
                id="loginEmail"
                name="email"
                placeholder="usuario@ejemplo.com"
                required
                maxLength="254"
                autoComplete="email"
                value={loginForm.email}
                onChange={handleLoginChange}
                className={loginErrors.email ? 'input-error' : ''}
              />
              {loginErrors.email && <p className="error" style={{ fontSize: '13px', marginTop: '-15px', marginBottom: '15px' }}>{loginErrors.email}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="loginPassword">Contraseña</label>
              <input
                type="password"
                id="loginPassword"
                name="password"
                placeholder="Contraseña"
                required
                maxLength="128"
                autoComplete="current-password"
                value={loginForm.password}
                onChange={handleLoginChange}
                className={loginErrors.password ? 'input-error' : ''}
              />
              {loginErrors.password && <p className="error" style={{ fontSize: '13px', marginTop: '-15px', marginBottom: '15px' }}>{loginErrors.password}</p>}
            </div>
            <button type="submit">Acceder</button>
            {loginStatus.text && (
              <p id="loginMessage" className={`form-message ${loginStatus.isError ? 'error' : 'success'}`} role="status" aria-live="polite">
                {loginStatus.text}
              </p>
            )}
          </form>
        </section>
      )}
    </main>
  )
}
