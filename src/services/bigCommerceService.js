import { fetchWithTimeout, handleJsonResponse } from './fetchClient'

const STORE_HASH = import.meta.env.VITE_BIGCOMMERCE_STORE_HASH
const CLIENT_ID = import.meta.env.VITE_BIGCOMMERCE_CLIENT_ID
const ACCESS_TOKEN = import.meta.env.VITE_BIGCOMMERCE_ACCESS_TOKEN

function assertConfig() {
  if (!STORE_HASH) {
    throw new Error('VITE_BIGCOMMERCE_STORE_HASH no está definido en .env')
  }
  if (!CLIENT_ID || !ACCESS_TOKEN) {
    throw new Error('VITE_BIGCOMMERCE_CLIENT_ID y VITE_BIGCOMMERCE_ACCESS_TOKEN deben estar definidos en .env')
  }
}

function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'X-Auth-Client': CLIENT_ID,
    'X-Auth-Token': ACCESS_TOKEN
  }
}

async function handleResponse(response) {
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`BigCommerce API error: ${response.status} ${response.statusText} - ${body}`)
  }
  return response.json()
}

function baseUrl() {
  return `https://api.bigcommerce.com/stores/${STORE_HASH}/v3`
}

export async function getBigCommerceProducts(params = {}) {
  assertConfig()
  const { signal, ...queryParams } = params
  const query = new URLSearchParams(queryParams).toString()
  const url = `${baseUrl()}/catalog/products${query ? `?${query}` : ''}`
  return handleJsonResponse(await fetchWithTimeout(url, { headers: getHeaders(), signal }), 'BigCommerce API')
}

export async function getBigCommerceProduct(id) {
  assertConfig()
  if (!id) throw new Error('ID de producto BigCommerce requerido')
  return handleJsonResponse(await fetchWithTimeout(`${baseUrl()}/catalog/products/${id}`, { headers: getHeaders() }), 'BigCommerce API')
}

export async function createBigCommerceProduct(product) {
  assertConfig()
  return handleJsonResponse(await fetchWithTimeout(`${baseUrl()}/catalog/products`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(product)
  }), 'BigCommerce API')
}
