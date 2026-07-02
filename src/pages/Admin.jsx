import React, { useState, useEffect } from 'react'
import localProductsData from '../data/products'

export default function Admin() {
  const [catalog, setCatalog] = useState([])
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    gramos: '100 g',
    image: ''
  })
  
  const [editingId, setEditingId] = useState(null)
  const [editProduct, setEditProduct] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    gramos: '100 g',
    image: ''
  })
  
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem('gympro_products')
    if (raw) {
      try {
        setCatalog(JSON.parse(raw))
        return
      } catch (error) {
        console.warn('Local storage gympro_products corrupted. Resetting.', error)
        localStorage.removeItem('gympro_products')
      }
    }

    const normalized = localProductsData.map((item, idx) => {
      const name = item.name || item.title || item.product_title || item.nombre || 'Producto'
      const description = item.description || item.short_description || item.body_html || item.descripcion || ''
      const priceValue = item.price || item.precio || item.regular_price || 0
      const price = Number(priceValue) || 0
      const image = item.image || item.imagen || '/productos/default-product.svg'
      const id = item.id || `prod-${idx}-${Date.now()}`
      const gramos = item.gramos || '100 g'
      const category = item.categoria || 'Suplementos'
      return { id, name, description, price, image, gramos, category }
    })
    localStorage.setItem('gympro_products', JSON.stringify(normalized))
    setCatalog(normalized)
  }, [])

  const handleCreate = (e) => {
    e.preventDefault()
    if (!newProduct.name.trim() || !newProduct.price) {
      setIsError(true)
      setMessage('El nombre y el precio son obligatorios.')
      return
    }
    const created = {
      id: 'prod-' + Date.now(),
      name: newProduct.name.trim(),
      category: newProduct.category.trim() || 'Suplementos',
      description: newProduct.description.trim() || 'Sin descripción.',
      price: Math.max(0, Number(newProduct.price) || 0),
      image: newProduct.image.trim() || '/productos/default-product.svg',
      gramos: newProduct.gramos.trim() || '100 g'
    }
    const updated = [created, ...catalog]
    setCatalog(updated)
    localStorage.setItem('gympro_products', JSON.stringify(updated))
    setNewProduct({ name: '', category: '', price: '', description: '', gramos: '100 g', image: '' })
    setIsError(false)
    setMessage('Producto creado exitosamente.')
    setTimeout(() => setMessage(''), 3000)
  }

  const startEdit = (prod) => {
    setEditingId(prod.id)
    setEditProduct({ ...prod })
  }

  const handleUpdate = (e) => {
    e.preventDefault()
    if (!editProduct.name.trim() || !editProduct.price) {
      setIsError(true)
      setMessage('El nombre y el precio son obligatorios.')
      return
    }
    const updated = catalog.map(item => {
      if (item.id === editingId) {
        return {
          ...item,
          name: editProduct.name.trim(),
          category: editProduct.category.trim() || 'Suplementos',
          description: editProduct.description.trim() || 'Sin descripción.',
          price: Math.max(0, Number(editProduct.price) || 0),
          image: editProduct.image.trim() || '/productos/default-product.svg',
          gramos: editProduct.gramos.trim() || '100 g'
        }
      }
      return item
    })
    setCatalog(updated)
    localStorage.setItem('gympro_products', JSON.stringify(updated))
    setEditingId(null)
    setIsError(false)
    setMessage('Producto actualizado correctamente.')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleDelete = (id) => {
    const updated = catalog.filter(item => item.id !== id)
    setCatalog(updated)
    localStorage.setItem('gympro_products', JSON.stringify(updated))
    setIsError(false)
    setMessage('Producto eliminado correctamente.')
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <main className="admin-page-container">
      {message && (
        <p className={`form-message ${isError ? 'error' : 'success'}`} role="status" aria-live="polite">
          {message}
        </p>
      )}

      <div className="admin-grid">
        {/* Form area: Create or Edit */}
        <section className="admin-form-section" aria-labelledby="form-section-title">
          <h3 id="form-section-title">
            {editingId ? 'Editar Producto' : 'Agregar Nuevo Producto'}
          </h3>
          
          <form onSubmit={editingId ? handleUpdate : handleCreate} className="admin-form">
            <div className="form-group">
              <label htmlFor="prod-name">Nombre del Producto *</label>
              <input
                type="text"
                id="prod-name"
                value={editingId ? editProduct.name : newProduct.name}
                onChange={(e) => {
                  const val = e.target.value
                  if (editingId) setEditProduct(prev => ({ ...prev, name: val }))
                  else setNewProduct(prev => ({ ...prev, name: val }))
                }}
                placeholder="Ej. Creatina Creapure"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="prod-category">Categoría</label>
              <input
                type="text"
                id="prod-category"
                value={editingId ? editProduct.category : newProduct.category}
                onChange={(e) => {
                  const val = e.target.value
                  if (editingId) setEditProduct(prev => ({ ...prev, category: val }))
                  else setNewProduct(prev => ({ ...prev, category: val }))
                }}
                placeholder="Ej. Proteínas, Creatinas, Aminoácidos"
              />
            </div>

            <div className="form-group">
              <label htmlFor="prod-price">Precio (COP) *</label>
              <input
                type="number"
                id="prod-price"
                min="0"
                value={editingId ? editProduct.price : newProduct.price}
                onChange={(e) => {
                  const val = e.target.value
                  if (editingId) setEditProduct(prev => ({ ...prev, price: val }))
                  else setNewProduct(prev => ({ ...prev, price: val }))
                }}
                placeholder="Ej. 45000"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="prod-gramos">Peso / Gramaje</label>
              <input
                type="text"
                id="prod-gramos"
                value={editingId ? editProduct.gramos : newProduct.gramos}
                onChange={(e) => {
                  const val = e.target.value
                  if (editingId) setEditProduct(prev => ({ ...prev, gramos: val }))
                  else setNewProduct(prev => ({ ...prev, gramos: val }))
                }}
                placeholder="Ej. 300 g, 2 lb"
              />
            </div>

            <div className="form-group">
              <label htmlFor="prod-image">URL de Imagen (Opcional)</label>
              <input
                type="text"
                id="prod-image"
                value={editingId ? editProduct.image : newProduct.image}
                onChange={(e) => {
                  const val = e.target.value
                  if (editingId) setEditProduct(prev => ({ ...prev, image: val }))
                  else setNewProduct(prev => ({ ...prev, image: val }))
                }}
                placeholder="Ej. /Imagenes/Proteina.jpg o enlace web"
              />
            </div>

            <div className="form-group">
              <label htmlFor="prod-desc">Descripción del Producto</label>
              <textarea
                id="prod-desc"
                rows="3"
                value={editingId ? editProduct.description : newProduct.description}
                onChange={(e) => {
                  const val = e.target.value
                  if (editingId) setEditProduct(prev => ({ ...prev, description: val }))
                  else setNewProduct(prev => ({ ...prev, description: val }))
                }}
                placeholder="Describe los beneficios del suplemento..."
              />
            </div>

            <div className="admin-form-buttons">
              <button type="submit" className="btn-admin-submit">
                {editingId ? 'Guardar Cambios' : 'Crear Producto'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn-admin-cancel"
                  onClick={() => {
                    setEditingId(null)
                    setEditProduct({
                      name: '',
                      category: '',
                      price: '',
                      description: '',
                      gramos: '100 g',
                      image: ''
                    })
                    setMessage('')
                    setIsError(false)
                  }}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Catalog Table: Read, Update, Delete */}
        <section className="admin-list-section" aria-labelledby="list-section-title">
          <h3 id="list-section-title">Catálogo Actual ({catalog.length} productos)</h3>
          
          <div className="admin-table-wrapper">
            <table className="admin-crud-table">
              <thead>
                <tr>
                  <th scope="col">Miniatura</th>
                  <th scope="col">Producto</th>
                  <th scope="col">Categoría</th>
                  <th scope="col">Precio</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {catalog.map(prod => (
                  <tr key={prod.id} className={editingId === prod.id ? 'row-editing' : ''}>
                    <td>
                      <div className="admin-thumb-wrap">
                        <img 
                          src={prod.image || '/productos/default-product.svg'} 
                          alt={prod.name} 
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/productos/default-product.svg';
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <strong>{prod.name}</strong>
                      <div className="muted">{prod.gramos}</div>
                    </td>
                    <td>{prod.category}</td>
                    <td>${prod.price.toLocaleString()}</td>
                    <td>
                      <div className="crud-actions-row">
                        <button
                          type="button"
                          className="btn-crud-edit"
                          onClick={() => startEdit(prod)}
                          aria-label={`Editar ${prod.name}`}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="btn-crud-delete"
                          onClick={() => handleDelete(prod.id)}
                          aria-label={`Eliminar ${prod.name}`}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}
