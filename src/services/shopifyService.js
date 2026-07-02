import { fetchWithTimeout, handleJsonResponse } from './fetchClient'

const STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE
const API_TOKEN = import.meta.env.VITE_SHOPIFY_API_TOKEN
const API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2024-01'

function assertConfig() {
  if (!STORE_DOMAIN) {
    throw new Error('VITE_SHOPIFY_STORE no está definido en .env')
  }
  if (!API_TOKEN) {
    throw new Error('VITE_SHOPIFY_API_TOKEN no está definido en .env')
  }
}

function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'X-Shopify-Access-Token': API_TOKEN
  }
}

async function handleResponse(response) {
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`Shopify API error: ${response.status} ${response.statusText} - ${body}`)
  }
  return response.json()
}

function getBaseUrl() {
  return `https://${STORE_DOMAIN}/admin/api/${API_VERSION}`
}

export async function getShopifyProducts(params = {}) {
  assertConfig()
  const { signal } = params
  const data = await handleJsonResponse(await fetchWithTimeout(`${getBaseUrl()}/products.json`, {
    headers: getHeaders(),
    signal
  }), 'Shopify API')
  return data.products || []
}

export async function getShopifyProduct(id, options = {}) {
  assertConfig()
  if (!id) throw new Error('ID de producto Shopify requerido')
  const { signal } = options
  const data = await handleJsonResponse(await fetchWithTimeout(`${getBaseUrl()}/products/${id}.json`, {
    headers: getHeaders(),
    signal
  }), 'Shopify API')
  return data.product
}

export async function createShopifyProduct(product) {
  assertConfig()
  const data = await handleJsonResponse(await fetchWithTimeout(`${getBaseUrl()}/products.json`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ product })
  }), 'Shopify API')
  return data.product
}

export async function updateShopifyProduct(id, product) {
  assertConfig()
  if (!id) throw new Error('ID de producto Shopify requerido')
  const data = await handleJsonResponse(await fetchWithTimeout(`${getBaseUrl()}/products/${id}.json`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ product })
  }), 'Shopify API')
  return data.product
}

export async function deleteShopifyProduct(id) {
  assertConfig()
  if (!id) throw new Error('ID de producto Shopify requerido')
  const response = await fetchWithTimeout(`${getBaseUrl()}/products/${id}.json`, {
    method: 'DELETE',
    headers: getHeaders()
  })
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`Shopify API error: ${response.status} ${response.statusText} - ${body}`)
  }
  return { id, deleted: true }
}
