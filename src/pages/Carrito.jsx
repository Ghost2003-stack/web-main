import React, { useEffect, useState } from 'react'
import AccessibilityWidget from '../components/AccessibilityWidget'
import { getCart, removeFromCart, updateQuantity, clearCart } from '../js/app'
import { Link } from 'react-router-dom'

export default function Carrito(){
  const [cart, setCart] = useState([])
  const [message, setMessage] = useState('')
  const [statusType, setStatusType] = useState('success') // 'success' | 'error'

  useEffect(()=>{
    setCart(getCart())
  }, [])

  function handleRemove(i){
    const updated = removeFromCart(i)
    setCart(updated)
    setStatusType('success')
    setMessage('Producto eliminado del carrito.')
    setTimeout(() => setMessage(''), 3000)
  }

  function handleQtyChange(i, value){
    const qty = Math.max(1, Number(value) || 1)
    const updated = updateQuantity(i, qty)
    setCart(updated)
  }

  function handleClear(){
    clearCart()
    setCart([])
    setStatusType('success')
    setMessage('El carrito ha sido vaciado.')
    setTimeout(() => setMessage(''), 3000)
  }

  function handleCheckout(){
    if(!cart.length){
      setStatusType('error')
      setMessage('No hay productos en el carrito.')
      return
    }
    setStatusType('success')
    setMessage('¡Compra realizada con éxito! (Simulación de Checkout)')
    clearCart()
    setCart([])
  }

  const total = cart.reduce((sum, item)=> sum + (Number(item.precio || 0) * Number(item.cantidad || 1)), 0)

  return (
    <main className="cart-page-container">
      {/* Panel de accesibilidad integrado */}
      <AccessibilityWidget />

      <h2 className="cart-title">Tu Carrito de Compras</h2>
      
      {message && (
        <p className={`form-message ${statusType === 'error' ? 'error' : 'success'}`} role="status" aria-live="polite">
          {message}
        </p>
      )}

      {cart.length === 0 ? (
        <section className="empty-cart-state" aria-label="Carrito vacío">
          <div className="empty-cart-icon" aria-hidden="true">🛒</div>
          <h3>Tu carrito está vacío</h3>
          <p>Explora nuestra gama de proteínas, creatinas y aminoácidos para potenciar tus entrenamientos.</p>
          <Link to="/productos" className="btn-back-store">Ver Catálogo de Productos</Link>
        </section>
      ) : (
        <div className="cart-content-grid">
          {/* List of products */}
          <section className="cart-items-panel" aria-label="Productos en el carrito">
            <ul className="cart-items-list">
              {cart.map((item, i) => (
                <li key={i} className="cart-item-card">
                  <div className="cart-item-img-wrap">
                    <img 
                      src={item.imagen || '/Imagenes/Proteina.jpg'} 
                      alt={item.nombre} 
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/productos/default-product.svg';
                      }}
                    />
                  </div>
                  
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.nombre}</h3>
                    <div className="cart-item-price">Precio: ${Number(item.precio).toLocaleString()}</div>
                    
                    <div className="cart-item-qty-selector">
                      <label htmlFor={`qty-input-${i}`} className="visually-hidden">Cantidad para {item.nombre}</label>
                      <button 
                        type="button" 
                        className="qty-btn"
                        onClick={() => handleQtyChange(i, item.cantidad - 1)}
                        disabled={item.cantidad <= 1}
                        aria-label={`Disminuir cantidad de ${item.nombre}`}
                      >
                        -
                      </button>
                      <input 
                        type="number" 
                        id={`qty-input-${i}`}
                        min="1" 
                        value={item.cantidad} 
                        onChange={(e) => handleQtyChange(i, e.target.value)} 
                        className="qty-input"
                      />
                      <button 
                        type="button" 
                        className="qty-btn"
                        onClick={() => handleQtyChange(i, item.cantidad + 1)}
                        aria-label={`Aumentar cantidad de ${item.nombre}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <div className="cart-item-subtotal">
                      <span className="subtotal-label">Subtotal:</span>
                      <span className="subtotal-value">${(Number(item.precio) * Number(item.cantidad)).toLocaleString()}</span>
                    </div>
                    <button 
                      type="button" 
                      className="btn-remove-item"
                      onClick={() => handleRemove(i)}
                      aria-label={`Eliminar ${item.nombre} del carrito`}
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Checkout Summary panel */}
          <aside className="cart-summary-panel" aria-labelledby="summary-title">
            <h3 id="summary-title">Resumen de Compra</h3>
            <hr className="divider" />
            
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${total.toLocaleString()}</span>
            </div>
            
            <div className="summary-row">
              <span>Envío:</span>
              <span className="shipping-free">¡Gratis en Bogotá!</span>
            </div>

            <div className="summary-row highlight">
              <span className="total-label">Total a Pagar:</span>
              <span className="total-value">${total.toLocaleString()}</span>
            </div>

            <div className="summary-actions">
              <button 
                type="button" 
                className="btn-checkout" 
                onClick={handleCheckout}
              >
                Proceder al Pago
              </button>
              <button 
                type="button" 
                className="btn-clear-cart" 
                onClick={handleClear}
              >
                Vaciar Carrito
              </button>
            </div>
            
            <div className="gympro-guarantee">
              <span className="shield-icon">🛡️</span>
              <p>Compra 100% segura. Suplementos autorizados con certificación de calidad.</p>
            </div>
          </aside>
        </div>
      )}
    </main>
  )
}
