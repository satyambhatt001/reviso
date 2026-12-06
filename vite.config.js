import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Runs the Vercel functions (/api/chat.js and the /api/v1 accounts API) inside `npm run dev`,
// so the AI works locally with keys from a .env file — no `vercel dev` needed.
// Values from .env are re-read on every request, so editing .env takes effect without a restart.
// Variables already set in the shell (not by us) win.
const fromDotenv = new Set()
function applyEnv() {
  const env = loadEnv('development', process.cwd(), '')
  for (const [k, v] of Object.entries(env)) {
    if (process.env[k] === undefined || fromDotenv.has(k)) {
      process.env[k] = v
      fromDotenv.add(k)
    }
  }
  for (const k of fromDotenv) if (!(k in env)) delete process.env[k] // line removed from .env
}

function apiDevServer() {
  return {
    name: 'reviso-api-dev',
    configureServer(server) {
      // The accounts API (Express, in /server) under /api/v1.
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api/v1/') && req.url !== '/api/v1') return next()
        applyEnv()
        try {
          const { default: handler } = await server.ssrLoadModule('/server/app.js')
          handler(req, res)
        } catch (e) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: String(e?.message || e) }))
        }
      })

      server.middlewares.use('/api/chat', async (req, res) => {
        applyEnv()

        let raw = ''
        for await (const chunk of req) raw += chunk
        try {
          req.body = raw ? JSON.parse(raw) : {}
        } catch {
          req.body = {}
        }
        res.status = (code) => {
          res.statusCode = code
          return res
        }
        res.json = (obj) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(obj))
        }
        try {
          const { default: handler } = await server.ssrLoadModule('/api/chat.js')
          await handler(req, res)
        } catch (e) {
          res.status(500).json({ error: String(e?.message || e) })
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), apiDevServer()],
  build: {
    chunkSizeWarningLimit: 1000, // the main chunk is mostly the question text
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          markdown: ['react-markdown', 'remark-gfm', 'rehype-highlight'],
        },
      },
    },
  },
})
