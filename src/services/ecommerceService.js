import products from '../data/products'
import {
  getWooCommerceProducts,
  getWooCommerceProduct,
  createWooCommerceProduct,
  updateWooCommerceProduct,
  deleteWooCommerceProduct
} from './woocommerceService'
import {
  getShopifyProducts,
  getShopifyProduct,
  createShopifyProduct,
  updateShopifyProduct,
  deleteShopifyProduct
} from './shopifyService'
import {
  getShopifyProducts as getShopifyStorefrontProducts,
  getShopifyProduct as getShopifyStorefrontProduct
} from './shopifyStorefrontService'
import {
  getMedusaProducts,
  getMedusaProduct,
  createMedusaCart,
  addItemToMedusaCart
} from './medusaService'
import {
  getBigCommerceProducts,
  getBigCommerceProduct,
  createBigCommerceProduct
} from './bigCommerceService'
import {
  getSupplements,
  getSupplementById,
  createSupplement,
  updateSupplement,
  deleteSupplement
} from './supplementsService'

const provider = import.meta.env.VITE_ECOMMERCE_PROVIDER || 'local'
const hasWoo = import.meta.env.VITE_WOOCOMMERCE_URL && import.meta.env.VITE_WOOCOMMERCE_KEY && import.meta.env.VITE_WOOCOMMERCE_SECRET
const hasShopify = import.meta.env.VITE_SHOPIFY_STORE && import.meta.env.VITE_SHOPIFY_API_TOKEN
const hasMedusa = import.meta.env.VITE_MEDUSA_API_URL
const hasBigCommerce = import.meta.env.VITE_BIGCOMMERCE_STORE_HASH && import.meta.env.VITE_BIGCOMMERCE_CLIENT_ID && import.meta.env.VITE_BIGCOMMERCE_ACCESS_TOKEN
const hasSupplements = import.meta.env.VITE_SUPPLEMENTS_API_URL

function getLocalProducts() {
  return Promise.resolve(products)
}

function getFallbackResult() {
  return Promise.resolve({
    products,
    warning: 'No fue posible conectar con el proveedor externo. Se muestran productos locales.'
  })
}

export async function getOpenFoodFactsProducts(params = {}) {
  const url = 'https://world.openfoodfacts.org/api/v2/search?categories_tags=dietary-supplements&fields=code,product_name,brands,image_front_url,ingredients_text,quantity&page_size=12'
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Open Food Facts API error: ${response.status} ${response.statusText}`)
    }
    const data = await response.json()
    return (data.products || []).map(item => {
      const code = item.code || String(Math.random())
      const codeNum = parseInt(code.slice(-4)) || 500
      const precio = 15000 + (codeNum % 60) * 1000
      return {
        id: 'off-' + code,
        nombre: item.product_name || 'Suplemento Deportivo',
        marca: item.brands || 'Genérico',
        categoria: 'Suplemento',
        descripcion: item.ingredients_text ? item.ingredients_text.slice(0, 100) + '...' : 'Ingredientes y proteínas de alta calidad.',
        precio: precio,
        imagen: item.image_front_url || '/Imagenes/default-product.svg',
        gramos: item.quantity || '100 g',
        stock: 12
      }
    })
  } catch (error) {
    console.error('Error fetching Open Food Facts products:', error)
    throw error
  }
}

export async function getOpenFoodFactsProduct(id) {
  const code = id.replace('off-', '')
  const url = `https://world.openfoodfacts.org/api/v2/product/${code}?fields=code,product_name,brands,image_front_url,ingredients_text,quantity`
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Open Food Facts API error: ${response.status} ${response.statusText}`)
    }
    const data = await response.json()
    const item = data.product
    if (!item) return null
    const codeNum = parseInt(code.slice(-4)) || 500
    const precio = 15000 + (codeNum % 60) * 1000
    return {
      id: 'off-' + code,
      nombre: item.product_name || 'Suplemento Deportivo',
      marca: item.brands || 'Genérico',
      categoria: 'Suplemento',
      descripcion: item.ingredients_text || 'Ingredientes y proteínas de alta calidad.',
      precio: precio,
      imagen: item.image_front_url || '/Imagenes/default-product.svg',
      gramos: item.quantity || '100 g',
      stock: 12
    }
  } catch (error) {
    console.error('Error fetching Open Food Facts product detail:', error)
    throw error
  }
}

export async function getEcommerceProducts(params = {}) {
  try {
    if (provider === 'openfoodfacts') {
      const result = await getOpenFoodFactsProducts(params)
      return { products: result }
    }

    if (provider === 'woocommerce' && hasWoo) {
      const result = await getWooCommerceProducts(params)
      return { products: result }
    }

    if (provider === 'shopify' && hasShopify) {
      const result = await getShopifyStorefrontProducts(params.per_page || 20)
      return { products: result }
    }

    if (provider === 'medusa' && hasMedusa) {
      const result = await getMedusaProducts(params)
      return { products: result }
    }

    if (provider === 'bigcommerce' && hasBigCommerce) {
      const result = await getBigCommerceProducts(params)
      return { products: result }
    }

    if (provider === 'local') {
      return { products }
    }

    if (hasSupplements) {
      const result = await getSupplements(params)
      return { products: result }
    }

    if (hasWoo) {
      const result = await getWooCommerceProducts(params)
      return { products: result }
    }

    if (hasShopify) {
      const result = await getShopifyStorefrontProducts(params.per_page || 20)
      return { products: result }
    }

    if (hasMedusa) {
      const result = await getMedusaProducts(params)
      return { products: result }
    }

    if (hasBigCommerce) {
      const result = await getBigCommerceProducts(params)
      return { products: result }
    }

    return { products }
  } catch (error) {
    return getFallbackResult()
  }
}

export async function getEcommerceProduct(id) {
  if (!id) {
    return Promise.reject(new Error('ID de producto requerido'))
  }

  try {
    if (id.startsWith('off-')) {
      return await getOpenFoodFactsProduct(id)
    }

    if (provider === 'woocommerce' && hasWoo) {
      return await getWooCommerceProduct(id)
    }

    if (provider === 'shopify' && hasShopify) {
      return await getShopifyStorefrontProduct(id)
    }

    if (provider === 'medusa' && hasMedusa) {
      return await getMedusaProduct(id)
    }

    if (provider === 'bigcommerce' && hasBigCommerce) {
      return await getBigCommerceProduct(id)
    }

    if (provider === 'local') {
      const local = await getLocalProducts()
      return local.find(item => item.id === id)
    }

    if (hasSupplements) {
      return await getSupplementById(id)
    }

    if (hasWoo) {
      return await getWooCommerceProduct(id)
    }

    if (hasShopify) {
      return await getShopifyStorefrontProduct(id)
    }

    if (hasMedusa) {
      return await getMedusaProduct(id)
    }

    if (hasBigCommerce) {
      return await getBigCommerceProduct(id)
    }

    const local = await getLocalProducts()
    return local.find(item => item.id === id)
  } catch (error) {
    const local = await getLocalProducts()
    return local.find(item => item.id === id)
  }
}

export const ecommerceAdmin = {
  createSupplement,
  updateSupplement,
  deleteSupplement,
  createWooCommerceProduct,
  updateWooCommerceProduct,
  deleteWooCommerceProduct,
  createShopifyProduct,
  updateShopifyProduct,
  deleteShopifyProduct,
  createBigCommerceProduct
}
