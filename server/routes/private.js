// Private sections (my projects, my internship). They live in server/private/*.md, which is
// git-ignored, so they're never in the public repo or the website bundle. They're only sent to the
// owner's verified account. A deploy with the Vercel CLI uploads the folder (see .vercelignore) and
// vercel.json bundles it with the API function, so the live site has it too.
import { Router } from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { wrap } from '../http.js'
import { isOwner } from '../auth.js'

const r = Router()
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'private')

r.get('/', wrap(async (req, res) => {
  res.set('Cache-Control', 'private, no-store')
  const user = await req.store.users.findById(req.userId)
  if (!isOwner(user)) return res.json({ sections: [] })
  // sections.json gives names, descriptions and order; every .md file in the folder is a section
  const meta = JSON.parse(await fs.readFile(path.join(DIR, 'sections.json'), 'utf8').catch(() => '[]'))
  // the folder is git-ignored, so on a deploy from GitHub it simply isn't there
  const files = (await fs.readdir(DIR).catch(() => [])).filter((f) => f.endsWith('.md'))
  const ids = files.map((f) => f.replace(/\.md$/, ''))
  const rank = (id) => (meta.findIndex((m) => m.id === id) + 1 || 999)
  ids.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
  const sections = await Promise.all(
    ids.map(async (id) => {
      const m = meta.find((x) => x.id === id) || {}
      const name = m.name || id.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      return { id, name, full: m.full || name, blurb: m.blurb || '', raw: await fs.readFile(path.join(DIR, `${id}.md`), 'utf8') }
    }),
  )
  res.json({ sections })
}))

export default r
