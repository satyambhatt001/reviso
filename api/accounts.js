// Vercel serverless function for every /api/v1/* route. The Express app lives in /server.
// vercel.json rewrites /api/v1/<path> to /api/accounts?__p=<path>; this puts the original
// URL back so Express sees /api/v1/<path>. If Vercel already kept the original URL, it is left alone.
import app from '../server/app.js'

export default function handler(req, res) {
  if (!req.url.startsWith('/api/v1')) {
    const url = new URL(req.url, 'http://x')
    const path = url.searchParams.get('__p') || ''
    url.searchParams.delete('__p')
    const qs = url.searchParams.toString()
    req.url = '/api/v1/' + path.replace(/^\/+/, '') + (qs ? '?' + qs : '')
  }
  return app(req, res)
}
