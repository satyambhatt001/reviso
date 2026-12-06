import { Router } from 'express'
import { z } from 'zod'
import { wrap, tzOffset } from '../http.js'
import { review, qualityFromScore } from '../srs.js'
import { buildStats, dayKey } from '../stats.js'

const r = Router()

const sessionId = z.string().regex(/^[A-Za-z0-9_-]{8,64}$/, 'invalid session id')

const attemptBody = z
  .object({
    sessionId,
    mode: z.enum(['typed', 'voice']),
    source: z.enum(['sections', 'resume']).optional(),
    qid: z.string().min(1).max(300).optional(),
    section: z.string().max(60).optional(),
    question: z.string().trim().min(1).max(4000),
    answer: z.string().max(10000).optional().default(''),
    score: z.number().min(0),
    outOf: z.union([z.literal(5), z.literal(10)]),
    feedback: z.string().max(8000).optional().default(''),
  })
  .refine((a) => a.score <= a.outOf, { message: 'score is above the maximum', path: ['score'] })

// Save one scored interview answer. It also counts as a review for spaced repetition.
r.post('/', wrap(async (req, res) => {
  const body = attemptBody.parse(req.body)
  const attempt = await req.store.attempts.insert({ ...body, userId: req.userId })
  await req.store.users.bumpActivity(req.userId, dayKey(Date.now(), tzOffset(req)))
  if (body.qid) {
    const cur = await req.store.progress.get(req.userId, body.qid)
    await req.store.progress.upsert(req.userId, body.qid, { sr: review(cur?.sr, qualityFromScore(body.score, body.outOf)) })
  }
  res.status(201).json({ attempt })
}))

r.get('/', wrap(async (req, res) => {
  const q = z.object({ sessionId: sessionId.optional(), limit: z.coerce.number().int().min(1).max(500).optional() }).parse(req.query)
  res.json({ attempts: await req.store.attempts.list(req.userId, q) })
}))

r.get('/stats', wrap(async (req, res) => {
  const [attempts, user] = await Promise.all([req.store.attempts.list(req.userId), req.store.users.findById(req.userId)])
  res.json(buildStats(attempts, user?.activity || {}, tzOffset(req)))
}))

r.delete('/session/:sessionId', wrap(async (req, res) => {
  const id = sessionId.parse(req.params.sessionId)
  res.json({ deleted: await req.store.attempts.removeSession(req.userId, id) })
}))

export default r
