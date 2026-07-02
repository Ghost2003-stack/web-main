import React, { useCallback, useEffect, useState } from 'react'
import { initApp, agregarCarrito } from '../js/app'
import useApi from '../hooks/useApi'
import { getEcommerceProducts } from '../services/ecommerceService'
import localProductsData from '../data/products'

const DEFAULT_IMAGE = '/productos/default-product.svg'

const STATIC_PRODUCTS = [
  {
    id: 'whey-100g',
    name: 'Proteína Whey',
    description: 'Proteína de alta calidad para recuperación muscular.',
    price: 30000,
    image: '/Imagenes/Proteina.jpg'
  },
  {
    id: 'creatina-500g',
    name: 'Creatina Monohidrato',
    description: 'Aumenta fuerza y resistencia en entrenamientos intensos.',
    price: 40000,
    image: '/Imagenes/Creatina.jpg'
  },
  {
    id: 'bcaa-200g',
    name: 'BCAA Complex',
    description: 'Aminoácidos ramificados para mayor rendimiento.',
    price: 15000,
    image: '/Imagenes/Bcaa.jpg'
  }
]

function normalizeProducts(raw) {
  if (!raw) return []
  const candidates = Array.isArray(raw) ? raw : raw.products ?? raw.data ?? raw
  if (!Array.isArray(candidates)) return []

  return candidates.map(item => {
    const name = item.name || item.title || item.product_title || item.nombre || 'Producto'
    const description = item.description || item.short_description || item.body_html || item.descripcion || ''
    const priceValue = item.price || item.precio || item.regular_price || item.variants?.[0]?.price || item.prices?.price || item.calculated_price || item.price_range?.min_price || item.amount || 0
    const price = Number(priceValue) || 0
    const image = item.images?.[0]?.src || item.images?.[0]?.url || item.image?.src || item.image || item.imagen || item.thumbnail || DEFAULT_IMAGE
    const id = item.id || item.product_id || item.handle || item.nombre || name
    const gramos = item.gramos || '100 g'
    return { id, name, description, price, image, gramos }
  })
}

export default function Suplementos() {
  const [quantities, setQuantities] = useState({})
  const [appInitialized, setAppInitialized] = useState(false)
  const [localCatalog, setLocalCatalog] = useState([])
  const fetchProducts = useCallback(() => getEcommerceProducts({ per_page: 12 }), [])
  const { data: fetchedProducts, loading, error } = useApi(fetchProducts, [])

  const rawProducts = fetchedProducts?.products ?? fetchedProducts
  const products = normalizeProducts(rawProducts)

  useEffect(() => {
    const raw = localStorage.getItem('gympro_products')
    if (raw) {
      setLocalCatalog(JSON.parse(raw))
    } else {
      const normalized = localProductsData.map((item, idx) => {
        const name = item.name || item.title || item.product_title || item.nombre || 'Producto'
        const description = item.description || item.short_description || item.body_html || item.descripcion || ''
        const priceValue = item.price || item.precio || item.regular_price || 0
        const price = Number(priceValue) || 0
        const image = item.image || item.imagen || '/Imagenes/default-product.svg'
        const id = item.id || `prod-${idx}-${Date.now()}`
        const gramos = item.gramos || '100 g'
        const category = item.categoria || 'Suplementos'
        return { id, name, description, price, image, gramos, category }
      })
      localStorage.setItem('gympro_products', JSON.stringify(normalized))
      setLocalCatalog(normalized)
    }
  }, [])

  const displayedProducts = products.length ? products : localCatalog
  const providerMessage = fetchedProducts?.warning

  useEffect(() => {
    if (!appInitialized) {
      initApp()
      setAppInitialized(true)
    }
  }, [appInitialized])

  function handleQtyChange(id, value) {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, Number(value) || 1)
    }))
  }

  function handleAddToCart(product) {
    const cantidad = quantities[product.id] || 1
    agregarCarrito({
      nombre: product.name,
      precio: product.price,
      cantidad,
      imagen: product.image
    })
  }

  return (
    <>
    <main id="main-content">
      <p id="welcomeMessage" className="form-message" role="status" aria-live="polite"></p>

      <section className="carrusel">
        <h2>Carrusel de productos</h2>
        <div id="carouselExampleCaptions" className="carousel slide">
          <div className="carousel-indicators" role="tablist" aria-label="Indicadores del carrusel">
            <button type="button" className="active" aria-current="true" aria-label="Slide 1" role="tab"></button>
            <button type="button" aria-label="Slide 2" role="tab"></button>
            <button type="button" aria-label="Slide 3" role="tab"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/Imagenes/carrusel_1.png" className="d-block w-100" alt="Suplemento Proteína Whey" />
            </div>
            <div className="carousel-item">
              <img src="/Imagenes/carrusel_2.png" className="d-block w-100" alt="Suplemento Creatina" />
            </div>
            <div className="carousel-item">
              <img src="/Imagenes/carrusel_3.png" className="d-block w-100" alt="Suplemento BCAA" />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" id="anterior" aria-label="Diapositiva anterior">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button className="carousel-control-next" type="button" id="siguiente" aria-label="Diapositiva siguiente">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>
      </section>

      <section className="productos" aria-labelledby="productos-title">
        <h2 id="productos-title">Productos destacados</h2>
        <p id="cartMessage" className="form-message" role="status" aria-live="polite"></p>
        {providerMessage && <p className="form-message">{providerMessage}</p>}
        {error && <p className="form-message error">No se pudieron cargar los datos de la API. Mostrando catálogo local.</p>}
        {loading && <p className="form-message">Cargando productos...</p>}

        {displayedProducts.map((product) => {
          const productQty = quantities[product.id] || 1
          const productImage = product.image || product.imagen || DEFAULT_IMAGE
          return (
            <article key={product.id} className="producto">
              <img
                src={productImage}
                alt={product.name}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = DEFAULT_IMAGE
                }}
              />
              <div className="info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div>{product.gramos || '100 g'}</div>
                <div className="producto-acciones" aria-label={`Detalles del producto ${product.name}`}>
                  <div className="precio">Precio: ${product.price.toLocaleString()}</div>
                  <label htmlFor={`cantidad-${product.id}`}>Cantidad que desea llevar</label>
                  <input
                    type="number"
                    id={`cantidad-${product.id}`}
                    name={`cantidad-${product.id}`}
                    className="cantidad-input"
                    value={productQty}
                    min={1}
                    onChange={(e) => handleQtyChange(product.id, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    aria-label={`Agregar ${product.name} al carrito`}
                  >
                    Agregar al carrito
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </section>

      <section className="comparacion" aria-labelledby="comparacion-title">
        <h2 id="comparacion-title">Comparación de Suplementos</h2>
        <table>
          <caption>Comparación de beneficios y precios de suplementos</caption>
          <thead>
            <tr>
              <th scope="col">Producto</th>
              <th scope="col">Beneficio Principal</th>
              <th scope="col">Precio Aproximado</th>
            </tr>
          </thead>
          <tbody>
            {displayedProducts.slice(0, 3).map((prod) => (
              <tr key={prod.id}>
                <td>{prod.name}</td>
                <td>{prod.description}</td>
                <td>${prod.price.toLocaleString()}</td>
              </tr>
            ))}
            {displayedProducts.length === 0 && (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center' }}>No hay productos disponibles para comparar</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

    </main>
    </>
  )
}
