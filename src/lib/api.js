// Small client for the /api/v1 accounts API. The login cookie is httpOnly, so it's sent automatically.
export class ApiError extends Error {
  constructor(message, status, data = {}) {
    super(message)
    this.status = status
    this.data = data // the full error body, e.g. { needsVerification, retryAfter }
  }
}

async function request(method, path, body, { keepalive = false } = {}) {
  let res
  try {
    res = await fetch(`/api/v1${path}`, {
      method,
      credentials: 'same-origin',
      keepalive,
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        'X-TZ-Offset': String(new Date().getTimezoneOffset()),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError("Can't reach the server. Check your connection.", 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(data.error || `Request failed (${res.status})`, res.status, data)
  return data
}

export const api = {
  get: (p) => request('GET', p),
  post: (p, b, o) => request('POST', p, b ?? {}, o),
  put: (p, b, o) => request('PUT', p, b, o),
  del: (p) => request('DELETE', p),
}

// One id per mock interview, so its answers can be grouped and shared later.
export const newSessionId = () => {
  const a = new Uint8Array(12)
  crypto.getRandomValues(a)
  return 's' + Array.from(a, (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 20)
}
