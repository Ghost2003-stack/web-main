import { fetchWithTimeout, handleJsonResponse } from './fetchClient'

const MEDUSA_API_URL = import.meta.env.VITE_MEDUSA_API_URL

function assertConfig() {
  if (!MEDUSA_API_URL) {
    throw new Error('VITE_MEDUSA_API_URL no está definido en .env')
  }
}

async function handleResponse(response) {
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`Medusa API error: ${response.status} ${response.statusText} - ${body}`)
  }
  return response.json()
}

export async function getMedusaProducts(params = {}) {
  assertConfig()
  const { signal, ...queryParams } = params
  const query = new URLSearchParams({ limit: '20', ...queryParams }).toString()
  const data = await handleJsonResponse(await fetchWithTimeout(`${MEDUSA_API_URL.replace(/\/$/, '')}/store/products?${query}`, { signal }), 'Medusa API')
  return data.products || []
}

export async function getMedusaProduct(id) {
  assertConfig()
  if (!id) throw new Error('ID de producto Medusa requerido')
  return handleJsonResponse(await fetchWithTimeout(`${MEDUSA_API_URL.replace(/\/$/, '')}/store/products/${id}`), 'Medusa API')
}

export async function createMedusaCart() {
  assertConfig()
  return handleJsonResponse(await fetchWithTimeout(`${MEDUSA_API_URL.replace(/\/$/, '')}/store/carts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }), 'Medusa API')
}

export async function addItemToMedusaCart(cartId, item) {
  assertConfig()
  if (!cartId) throw new Error('ID de carrito Medusa requerido')
  return handleJsonResponse(await fetchWithTimeout(`${MEDUSA_API_URL.replace(/\/$/, '')}/store/carts/${cartId}/line-items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  }), 'Medusa API')
}
