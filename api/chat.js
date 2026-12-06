// Vercel serverless function:  GET /api/chat  → AI status
//                              POST /api/chat → { reply }
// Your API key stays on the server; the browser never sees it.
import { getProvider, complete, buildSystem, sanitizeMessages } from './_lib/llm.js'

const MODES = new Set(['tutor', 'explain', 'generate', 'evaluate', 'resume_questions', 'resume_chat', 'jd_match', 'evaluate_voice', 'notes_questions', 'quiz', 'bug_quiz'])
const JSON_MODES = new Set(['resume_questions', 'notes_questions', 'quiz', 'bug_quiz'])
const BIG_MODES = new Set(['quiz', 'bug_quiz'])

export default async function handler(req, res) {
  const provider = getProvider()
  const needsCode = Boolean(process.env.ACCESS_CODE)

  if (req.method === 'GET') {
    return res.status(200).json({
      enabled: Boolean(provider),
      provider: provider?.name || null,
      model: provider?.model || null,
      needsCode,
    })
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!provider) {
    return res.status(503).json({ error: 'AI is not configured. Add GEMINI_API_KEY (or another provider key) to your environment variables.' })
  }

  if (needsCode && req.headers['x-access-code'] !== process.env.ACCESS_CODE) {
    return res.status(401).json({ error: 'Access code required', needsCode: true })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = {}
    }
  }
  body = body || {}

  const mode = MODES.has(body.mode) ? body.mode : 'tutor'
  const messages = sanitizeMessages(body.messages)
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'messages must end with a user message' })
  }
  while (messages[0]?.role === 'assistant') messages.shift()

  try {
    const reply = await complete(provider, buildSystem(mode, body.context || {}), messages, { json: JSON_MODES.has(mode), maxTokens: BIG_MODES.has(mode) ? 8192 : undefined })
    return res.status(200).json({ reply: reply.trim() })
  } catch (err) {
    const msg = String(err?.message || err)
    const status = /quota|rate|429|exhausted/i.test(msg) ? 429 : 502
    return res.status(status).json({
      error: status === 429 ? 'Hit the AI rate limit. Wait a minute and try again.' : `AI provider error: ${msg.slice(0, 300)}`,
    })
  }
}
