import { Router } from 'express'
import { z } from 'zod'
import { wrap } from '../http.js'
import { seedFromStatus } from '../srs.js'

const r = Router()
export const qid = z.string().min(1).max(300)

const item = z.object({
  qid,
  s: z.enum(['known', 'revise']).nullable().optional(),
  star: z.boolean().optional(),
  at: z.number().int().positive(),
})
const putBody = z.object({ items: z.array(item).max(3000) })

const resumeBody = z.object({
  resume: z.record(z.any()).nullable(),
  resumeQuestions: z.array(z.record(z.any())).max(300).optional(),
})

const view = (p) => ({ qid: p.qid, s: p.s || null, star: Boolean(p.star), at: p.at || 0, sr: p.sr || null })

// Everything the browser needs to restore this user's progress.
r.get('/', wrap(async (req, res) => {
  const [items, user] = await Promise.all([req.store.progress.list(req.userId), req.store.users.findById(req.userId)])
  res.json({
    items: items.filter((p) => p.s || p.star).map(view),
    resume: user?.resume || null,
    resumeQuestions: user?.resumeQuestions || [],
  })
}))

// Bulk save. Each change carries the time it was made; an older change never overwrites a newer one.
r.put('/', wrap(async (req, res) => {
  const { items } = putBody.parse(req.body)
  let applied = 0
  for (const it of items) {
    const cur = await req.store.progress.get(req.userId, it.qid)
    if (cur?.at && cur.at > it.at) continue
    const patch = { s: it.s || null, star: it.star || null, at: it.at }
    if (it.s && !cur?.sr) patch.sr = seedFromStatus(it.s, it.at)
    await req.store.progress.upsert(req.userId, it.qid, patch)
    applied++
  }
  res.json({ applied })
}))

r.put('/resume', wrap(async (req, res) => {
  const { resume, resumeQuestions } = resumeBody.parse(req.body)
  const patch = { resume }
  if (resumeQuestions) patch.resumeQuestions = resumeQuestions
  await req.store.users.update(req.userId, patch)
  res.json({ ok: true })
}))

export default r
