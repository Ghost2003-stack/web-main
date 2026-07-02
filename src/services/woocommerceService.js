import { fetchWithTimeout, handleJsonResponse } from './fetchClient'

const BASE_URL = import.meta.env.VITE_WOOCOMMERCE_URL
const CONSUMER_KEY = import.meta.env.VITE_WOOCOMMERCE_KEY
const CONSUMER_SECRET = import.meta.env.VITE_WOOCOMMERCE_SECRET

function assertConfig() {
  if (!BASE_URL) {
    throw new Error('VITE_WOOCOMMERCE_URL no está definido en .env')
  }
  if (!CONSUMER_KEY || !CONSUMER_SECRET) {
    throw new Error('VITE_WOOCOMMERCE_KEY y VITE_WOOCOMMERCE_SECRET deben estar definidos en .env')
  }
}

function buildQuery(params = {}) {
  return new URLSearchParams(params).toString()
}

function getAuthHeaders() {
  const credentials = `${CONSUMER_KEY}:${CONSUMER_SECRET}`
  return {
    Authorization: `Basic ${btoa(credentials)}`,
    'Content-Type': 'application/json'
  }
}

async function handleResponse(response) {
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`WooCommerce API error: ${response.status} ${response.statusText} - ${body}`)
  }
  return response.json()
}

export async function getWooCommerceProducts(params = {}) {
  assertConfig()
  const { signal, ...searchParams } = params
  const query = buildQuery({ per_page: 20, status: 'publish', ...searchParams })
  const url = `${BASE_URL.replace(/\/$/, '')}/wp-json/wc/v3/products?${query}`
  return handleJsonResponse(await fetchWithTimeout(url, { headers: getAuthHeaders(), signal }), 'WooCommerce API')
}

export async function getWooCommerceProduct(id, options = {}) {
  assertConfig()
  if (!id) throw new Error('ID de producto WooCommerce requerido')
  const { signal } = options
  const url = `${BASE_URL.replace(/\/$/, '')}/wp-json/wc/v3/products/${id}`
  return handleJsonResponse(await fetchWithTimeout(url, { headers: getAuthHeaders(), signal }), 'WooCommerce API')
}

export async function createWooCommerceProduct(product, options = {}) {
  assertConfig()
  const { signal } = options
  const url = `${BASE_URL.replace(/\/$/, '')}/wp-json/wc/v3/products`
  return handleJsonResponse(await fetchWithTimeout(url, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(product),
    signal
  }), 'WooCommerce API')
}

export async function updateWooCommerceProduct(id, product) {
  assertConfig()
  if (!id) throw new Error('ID de producto WooCommerce requerido')
  const { signal } = options
  const url = `${BASE_URL.replace(/\/$/, '')}/wp-json/wc/v3/products/${id}`
  return handleJsonResponse(await fetchWithTimeout(url, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(product),
    signal
  }), 'WooCommerce API')
}

export async function deleteWooCommerceProduct(id) {
  assertConfig()
  if (!id) throw new Error('ID de producto WooCommerce requerido')
  const { signal } = options
  const url = `${BASE_URL.replace(/\/$/, '')}/wp-json/wc/v3/products/${id}?force=true`
  return handleJsonResponse(await fetchWithTimeout(url, {
    method: 'DELETE',
    headers: getAuthHeaders(),
    signal
  }), 'WooCommerce API')
}
