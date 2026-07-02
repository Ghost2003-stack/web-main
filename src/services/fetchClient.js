const DEFAULT_FETCH_TIMEOUT = 8000

export async function fetchWithTimeout(url, options = {}, timeout = DEFAULT_FETCH_TIMEOUT) {
  const controller = new AbortController()
  const signal = options.signal || controller.signal
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, { ...options, signal })
    return response
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function handleJsonResponse(response, serviceLabel = 'API') {
  if (!response.ok) {
    const body = await response.text().catch(() => '')
    throw new Error(`${serviceLabel} error: ${response.status} ${response.statusText}${body ? ` - ${body}` : ''}`)
  }
  return response.json()
}
