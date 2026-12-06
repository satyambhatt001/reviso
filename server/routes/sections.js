// Sections you create yourself, and the notes / study material you upload into them.
// The questions inside them are ordinary "my questions" (questions.js) with section = this id.
import { Router } from 'express'
import { z } from 'zod'
import { wrap, HttpError } from '../http.js'

const r = Router()
const MAX_SECTIONS = 50
const MAX_MATERIALS = 30
const MAX_TEXT = 300_000 // characters per uploaded file (about 150 pages of notes)

const sectionId = z.string().regex(/^u-[a-f0-9]{10}$/)
const meta = z.object({
  name: z.string().trim().min(1, 'give the section a name').max(60),
  blurb: z.string().trim().max(200).optional().default(''),
})
const materialBody = z.object({
  name: z.string().trim().min(1).max(120),
  kind: z.enum(['md', 'txt', 'pdf', 'paste']).default('txt'),
  text: z.string().min(1, 'the file is empty').max(MAX_TEXT, `files can be up to ${MAX_TEXT.toLocaleString()} characters`),
})

const mine = async (req) => {
  const s = await req.store.sections.get(req.userId, sectionId.parse(req.params.id))
  if (!s) throw new HttpError(404, 'Section not found')
  return s
}

r.get('/', wrap(async (req, res) => {
  res.json({ sections: await req.store.sections.list(req.userId) })
}))

r.post('/', wrap(async (req, res) => {
  const data = meta.parse(req.body)
  if ((await req.store.sections.list(req.userId)).length >= MAX_SECTIONS) throw new HttpError(400, `You can have up to ${MAX_SECTIONS} sections.`)
  res.status(201).json({ section: await req.store.sections.create(req.userId, data) })
}))

r.put('/:id', wrap(async (req, res) => {
  await mine(req)
  res.json({ section: await req.store.sections.update(req.userId, req.params.id, meta.parse(req.body)) })
}))

// Deleting a section deletes its questions and notes too.
r.delete('/:id', wrap(async (req, res) => {
  await mine(req)
  const questions = await req.store.questions.removeBySection(req.userId, req.params.id)
  await req.store.sections.remove(req.userId, req.params.id)
  res.json({ ok: true, questions })
}))

r.get('/:id/materials/:mid', wrap(async (req, res) => {
  const s = await mine(req)
  const m = s.materials.find((x) => x.id === req.params.mid)
  if (!m) throw new HttpError(404, 'File not found')
  res.json({ material: m })
}))

r.post('/:id/materials', wrap(async (req, res) => {
  const s = await mine(req)
  if (s.materials.length >= MAX_MATERIALS) throw new HttpError(400, `A section can hold up to ${MAX_MATERIALS} files.`)
  const data = materialBody.parse(req.body)
  const m = await req.store.sections.addMaterial(req.userId, s.id, { ...data, size: data.text.length })
  const { text, ...info } = m
  res.status(201).json({ material: info })
}))

r.delete('/:id/materials/:mid', wrap(async (req, res) => {
  await mine(req)
  if (!(await req.store.sections.removeMaterial(req.userId, req.params.id, req.params.mid))) throw new HttpError(404, 'File not found')
  res.json({ ok: true })
}))

export default r
