import { fetchWithTimeout, handleJsonResponse } from './fetchClient'

const SUPPLEMENTS_API_URL = import.meta.env.VITE_SUPPLEMENTS_API_URL

function assertConfig() {
  if (!SUPPLEMENTS_API_URL) {
    throw new Error('VITE_SUPPLEMENTS_API_URL no está definido en .env')
  }
}

async function handleResponse(response) {
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`Supplements API error: ${response.status} ${response.statusText} - ${body}`)
  }
  return response.json()
}

export async function getSupplements(params = {}) {
  assertConfig()
  const { signal, ...searchParams } = params
  const query = new URLSearchParams(searchParams).toString()
  const url = `${SUPPLEMENTS_API_URL.replace(/\/$/, '')}${query ? `?${query}` : ''}`
  return handleJsonResponse(await fetchWithTimeout(url, { headers: { 'Content-Type': 'application/json' }, signal }), 'Supplements API')
}

export async function getSupplementById(id, options = {}) {
  assertConfig()
  if (!id) throw new Error('ID de suplemento requerido')
  const { signal } = options
  const url = `${SUPPLEMENTS_API_URL.replace(/\/$/, '')}/${id}`
  return handleJsonResponse(await fetchWithTimeout(url, { headers: { 'Content-Type': 'application/json' }, signal }), 'Supplements API')
}

export async function createSupplement(payload) {
  assertConfig()
  const url = `${SUPPLEMENTS_API_URL.replace(/\/$/, '')}`
  return handleJsonResponse(await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }), 'Supplements API')
}

export async function updateSupplement(id, payload) {
  assertConfig()
  if (!id) throw new Error('ID de suplemento requerido')
  const url = `${SUPPLEMENTS_API_URL.replace(/\/$/, '')}/${id}`
  return handleJsonResponse(await fetchWithTimeout(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }), 'Supplements API')
}

export async function deleteSupplement(id) {
  assertConfig()
  if (!id) throw new Error('ID de suplemento requerido')
  const url = `${SUPPLEMENTS_API_URL.replace(/\/$/, '')}/${id}`
  return handleJsonResponse(await fetchWithTimeout(url, { method: 'DELETE' }), 'Supplements API')
}
