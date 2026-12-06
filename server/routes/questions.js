import { Router } from 'express'
import { z } from 'zod'
import { wrap, HttpError } from '../http.js'

const r = Router()
const MAX_PER_USER = 1000

const fields = {
  group: z.string().trim().max(80).optional().default(''),
  question: z.string().trim().min(3, 'write the question').max(500),
  answer: z.string().max(20000).optional().default(''),
  difficulty: z.enum(['easy', 'medium', 'hard']).nullable().optional().default(null),
  tags: z.array(z.string().trim().toLowerCase().min(1).max(30)).max(10).optional().default([]),
  frequency: z.enum(['high', 'medium', 'low']).optional().default('medium'),
}
const section = z.string().trim().regex(/^[a-z0-9-]{1,60}$/, 'pick a section')
const body = z.object({ section, ...fields })
const bulkBody = z.object({ section, items: z.array(z.object(fields)).min(1).max(300) })

// A question can go into a built-in section or one of your own (ids starting with "u-").
async function checkSection(req, id) {
  if (id.startsWith('u-') && !(await req.store.sections.get(req.userId, id))) throw new HttpError(400, 'That section no longer exists.')
}

r.get('/', wrap(async (req, res) => {
  res.json({ questions: await req.store.questions.list(req.userId) })
}))

r.post('/', wrap(async (req, res) => {
  const data = body.parse(req.body)
  await checkSection(req, data.section)
  if ((await req.store.questions.list(req.userId)).length >= MAX_PER_USER) {
    throw new HttpError(400, `You can keep up to ${MAX_PER_USER} questions.`)
  }
  res.status(201).json({ question: await req.store.questions.create(req.userId, data) })
}))

// Import many at once (from an uploaded notes file).
r.post('/bulk', wrap(async (req, res) => {
  const { section: sec, items } = bulkBody.parse(req.body)
  await checkSection(req, sec)
  const have = (await req.store.questions.list(req.userId)).length
  if (have + items.length > MAX_PER_USER) {
    throw new HttpError(400, `That would take you over ${MAX_PER_USER} questions (you have ${have}).`)
  }
  res.status(201).json({ questions: await req.store.questions.createMany(req.userId, items.map((it) => ({ ...it, section: sec }))) })
}))

r.put('/:id', wrap(async (req, res) => {
  const data = body.parse(req.body)
  await checkSection(req, data.section)
  const q = await req.store.questions.update(req.userId, req.params.id, data)
  if (!q) throw new HttpError(404, 'Question not found')
  res.json({ question: q })
}))

r.delete('/:id', wrap(async (req, res) => {
  if (!(await req.store.questions.remove(req.userId, req.params.id))) throw new HttpError(404, 'Question not found')
  res.json({ ok: true })
}))

export default r
