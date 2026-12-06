// Reviso accounts API (Express). Mounted at /api/v1.
// On Vercel it runs as one serverless function (api/accounts.js, via a rewrite in vercel.json); in `npm run dev`
// the Vite plugin in vite.config.js hands /api/v1 requests to the same app.
import express from 'express'
import cookieParser from 'cookie-parser'
import { ZodError } from 'zod'
import { config } from './config.js'
import { getStore } from './db/index.js'
import { readUserId } from './auth.js'
import { HttpError, wrap } from './http.js'
import authRoutes from './routes/auth.js'
import progressRoutes from './routes/progress.js'
import reviewRoutes from './routes/review.js'
import attemptRoutes from './routes/attempts.js'
import questionRoutes from './routes/questions.js'
import shareRoutes from './routes/shares.js'
import privateRoutes from './routes/private.js'
import sectionRoutes from './routes/sections.js'

export function createApp() {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', 1) // Vercel sits in front; use its client IP for the login limiter
  app.use(express.json({ limit: '1mb' })) // uploaded notes can be a few hundred KB
  app.use(cookieParser())

  const api = express.Router()

  api.get('/health', (req, res) => {
    const cfg = config()
    res.json({ accounts: cfg.storeKind !== 'none' && Boolean(cfg.jwtSecret), store: cfg.storeKind })
  })

  // Every other route needs a database; attach it (and the signed-in user id, if any) to req.
  api.use(
    wrap(async (req, res, next) => {
      const cfg = config()
      if (cfg.storeKind === 'none' || !cfg.jwtSecret) {
        throw new HttpError(503, 'Accounts are not set up on this server. Add MONGODB_URI and JWT_SECRET to the environment.')
      }
      req.store = await getStore()
      req.userId = readUserId(req)
      next()
    }),
  )

  api.use('/auth', authRoutes)
  api.use('/shares', shareRoutes) // GET /shares/:id is public; the rest checks login itself

  api.use((req, res, next) => {
    if (!req.userId) return next(new HttpError(401, 'Please sign in first.'))
    next()
  })
  api.use('/progress', progressRoutes)
  api.use('/review', reviewRoutes)
  api.use('/attempts', attemptRoutes)
  api.use('/questions', questionRoutes)
  api.use('/private', privateRoutes)
  api.use('/my-sections', sectionRoutes)

  api.use((req, res, next) => next(new HttpError(404, 'Not found')))

  app.use('/api/v1', api)

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err instanceof ZodError) {
      const first = err.issues[0]
      return res.status(400).json({ error: `${first.path.join('.') || 'input'}: ${first.message}` })
    }
    if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' })
    if (err?.type === 'entity.too.large') return res.status(413).json({ error: 'Request is too large' })
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message, ...(err.extra || {}) })
    const msg = `${err?.name || ''} ${err?.message || err}`
    if (/bad auth|authentication failed/i.test(msg)) {
      return res.status(503).json({ error: 'The database rejected the username or password in MONGODB_URI. Check it matches the database user in Atlas.' })
    }
    if (/ECONNREFUSED|ServerSelection|querySrv|ENOTFOUND|ETIMEOUT/i.test(msg)) {
      return res.status(503).json({ error: 'Could not reach the database. Check MONGODB_URI and that this IP is allowed in Atlas (Network Access).' })
    }
    console.error('[reviso api]', err)
    // locally, show the real reason; in production keep it generic
    res.status(500).json({ error: config().isProd ? 'Something went wrong on the server.' : `Server error: ${String(err?.message || err).slice(0, 300)}` })
  })

  return app
}

let app
export default function handler(req, res) {
  app ||= createApp()
  return app(req, res)
}
