import { Router } from 'express'
import { z } from 'zod'
import { wrap, tzOffset } from '../http.js'
import { review, DAY } from '../srs.js'
import { dayKey } from '../stats.js'
import { qid } from './progress.js'

const r = Router()

// Questions due for revision now, plus how many are coming up.
r.get('/today', wrap(async (req, res) => {
  const now = Date.now()
  const tz = tzOffset(req)
  const today = dayKey(now, tz)
  const all = (await req.store.progress.list(req.userId)).filter((p) => p.sr)
  const due = all.filter((p) => p.sr.due <= now).sort((a, b) => a.sr.due - b.sr.due)
  res.json({
    due: due.map((p) => ({ qid: p.qid, s: p.s || null, sr: p.sr })),
    reviewedToday: all.filter((p) => p.sr.last && dayKey(p.sr.last, tz) === today).length,
    upcomingWeek: all.filter((p) => p.sr.due > now && p.sr.due <= now + 7 * DAY).length,
    scheduled: all.length,
    nextDue: all.filter((p) => p.sr.due > now).reduce((m, p) => Math.min(m, p.sr.due), Infinity),
  })
}))

const gradeBody = z.object({ quality: z.number().int().min(0).max(5) })

r.post('/:qid', wrap(async (req, res) => {
  const id = qid.parse(req.params.qid)
  const { quality } = gradeBody.parse(req.body)
  const cur = await req.store.progress.get(req.userId, id)
  const sr = review(cur?.sr, quality)
  // Keep the revisit/known label in step with how the recall went.
  const s = quality < 3 ? 'revise' : quality >= 4 ? 'known' : cur?.s || 'revise'
  const saved = await req.store.progress.upsert(req.userId, id, { sr, s, at: Date.now() })
  await req.store.users.bumpActivity(req.userId, dayKey(Date.now(), tzOffset(req)))
  res.json({ item: { qid: saved.qid, s: saved.s, star: Boolean(saved.star), at: saved.at, sr: saved.sr } })
}))

export default r
