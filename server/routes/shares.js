import { Router } from 'express'
import crypto from 'node:crypto'
import { z } from 'zod'
import { wrap, HttpError } from '../http.js'

const r = Router()

const needUser = (req) => {
  if (!req.userId) throw new HttpError(401, 'Please sign in first.')
}
const shareId = z.string().regex(/^[A-Za-z0-9_-]{8,32}$/)

// Public: anyone with the link can read a shared report. Only the frozen report is returned.
r.get('/:id', wrap(async (req, res) => {
  const parsed = shareId.safeParse(req.params.id)
  const s = parsed.success ? await req.store.shares.get(parsed.data) : null
  if (!s) throw new HttpError(404, 'This report does not exist or was deleted.')
  res.json({ share: { id: s.id, title: s.title, author: s.author || null, createdAt: s.createdAt, report: s.report } })
}))

r.get('/', wrap(async (req, res) => {
  needUser(req)
  const list = await req.store.shares.list(req.userId)
  res.json({
    shares: list.map((s) => ({ id: s.id, sessionId: s.sessionId, title: s.title, createdAt: s.createdAt, avg: s.report?.avg ?? null })),
  })
}))

const createBody = z.object({
  sessionId: z.string().regex(/^[A-Za-z0-9_-]{8,64}$/),
  showName: z.boolean().optional().default(true),
  includeAnswers: z.boolean().optional().default(true),
})

// Freezes one interview session into a report. Later changes to your data don't alter it.
r.post('/', wrap(async (req, res) => {
  needUser(req)
  const { sessionId, showName, includeAnswers } = createBody.parse(req.body)
  const rows = (await req.store.attempts.list(req.userId, { sessionId })).reverse()
  if (!rows.length) throw new HttpError(404, 'No answers found for that interview.')
  const user = await req.store.users.findById(req.userId)
  const pcts = rows.map((a) => (a.score / a.outOf) * 100)
  const report = {
    mode: rows[0].mode,
    startedAt: rows[0].createdAt,
    avg: Math.round(pcts.reduce((s, x) => s + x, 0) / pcts.length),
    rounds: rows.map((a) => ({
      question: a.question,
      section: a.section || null,
      answer: includeAnswers ? a.answer || '' : null,
      score: a.score,
      outOf: a.outOf,
      feedback: a.feedback || '',
    })),
  }
  const share = await req.store.shares.create({
    id: crypto.randomBytes(9).toString('base64url'),
    userId: req.userId,
    sessionId,
    title: `${rows[0].mode === 'voice' ? 'Voice' : 'Typed'} mock interview, ${rows.length} question${rows.length === 1 ? '' : 's'}`,
    author: showName ? user?.name || null : null,
    report,
  })
  res.status(201).json({ share: { id: share.id, title: share.title, createdAt: share.createdAt } })
}))

r.delete('/:id', wrap(async (req, res) => {
  needUser(req)
  if (!(await req.store.shares.remove(req.userId, req.params.id))) throw new HttpError(404, 'Not found')
  res.json({ ok: true })
}))

export default r
