// Development store: everything in one JSON file (.reviso-dev-db.json, git-ignored).
// It has the same methods as the MongoDB store in mongo.js, so the routes don't care which one runs.
import fs from 'node:fs'
import crypto from 'node:crypto'

const newId = () => crypto.randomBytes(12).toString('hex')
const clone = (x) => (x == null ? x : JSON.parse(JSON.stringify(x)))

export function createFileStore(path) {
  let db = { users: [], progress: [], attempts: [], questions: [], shares: [], sections: [] }
  if (path && fs.existsSync(path)) {
    try {
      db = { ...db, ...JSON.parse(fs.readFileSync(path, 'utf8')) }
    } catch {
      /* corrupt file: start fresh rather than crash */
    }
  }
  let timer
  const save = () => {
    if (!path) return
    clearTimeout(timer)
    timer = setTimeout(() => {
      fs.writeFileSync(path + '.tmp', JSON.stringify(db))
      fs.renameSync(path + '.tmp', path)
    }, 50)
  }

  return {
    kind: 'file',

    users: {
      async create({ email, name, passwordHash, verified = false }) {
        if (db.users.some((u) => u.email === email)) {
          const e = new Error('duplicate'); e.code = 11000; throw e
        }
        const u = { id: newId(), email, name, passwordHash, verified, otp: null, resume: null, resumeQuestions: [], createdAt: new Date().toISOString() }
        db.users.push(u); save()
        return clone(u)
      },
      async findByEmail(email) { return clone(db.users.find((u) => u.email === email) || null) },
      async findById(id) { return clone(db.users.find((u) => u.id === id) || null) },
      async update(id, patch) {
        const u = db.users.find((x) => x.id === id)
        if (!u) return null
        Object.assign(u, clone(patch)); save()
        return clone(u)
      },
      async bumpActivity(id, day) {
        const u = db.users.find((x) => x.id === id)
        if (!u) return
        u.activity ||= {}
        u.activity[day] = (u.activity[day] || 0) + 1
        save()
      },
    },

    progress: {
      async list(userId) { return clone(db.progress.filter((p) => p.userId === userId)) },
      async get(userId, qid) { return clone(db.progress.find((p) => p.userId === userId && p.qid === qid) || null) },
      async upsert(userId, qid, patch) {
        let p = db.progress.find((x) => x.userId === userId && x.qid === qid)
        if (!p) { p = { userId, qid }; db.progress.push(p) }
        for (const [k, v] of Object.entries(clone(patch))) {
          if (v === null) delete p[k]
          else p[k] = v
        }
        save()
        return clone(p)
      },
    },

    attempts: {
      async insert(doc) {
        const a = { id: newId(), ...clone(doc), createdAt: new Date().toISOString() }
        db.attempts.push(a); save()
        return clone(a)
      },
      async list(userId, { sessionId, limit } = {}) {
        let rows = db.attempts.filter((a) => a.userId === userId && (!sessionId || a.sessionId === sessionId))
        rows = rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        return clone(limit ? rows.slice(0, limit) : rows)
      },
      async removeSession(userId, sessionId) {
        const before = db.attempts.length
        db.attempts = db.attempts.filter((a) => !(a.userId === userId && a.sessionId === sessionId))
        save()
        return before - db.attempts.length
      },
    },

    questions: {
      async list(userId) {
        return clone(db.questions.filter((q) => q.userId === userId).sort((a, b) => a.createdAt.localeCompare(b.createdAt)))
      },
      async create(userId, data) {
        const now = new Date().toISOString()
        const q = { id: newId(), userId, ...clone(data), createdAt: now, updatedAt: now }
        db.questions.push(q); save()
        return clone(q)
      },
      async createMany(userId, items) {
        const now = new Date().toISOString()
        const made = items.map((data) => ({ id: newId(), userId, ...clone(data), createdAt: now, updatedAt: now }))
        db.questions.push(...made); save()
        return clone(made)
      },
      async removeBySection(userId, section) {
        const before = db.questions.length
        db.questions = db.questions.filter((x) => !(x.userId === userId && x.section === section))
        save()
        return before - db.questions.length
      },
      async update(userId, id, data) {
        const q = db.questions.find((x) => x.id === id && x.userId === userId)
        if (!q) return null
        Object.assign(q, clone(data), { updatedAt: new Date().toISOString() }); save()
        return clone(q)
      },
      async remove(userId, id) {
        const before = db.questions.length
        db.questions = db.questions.filter((x) => !(x.id === id && x.userId === userId))
        save()
        return before !== db.questions.length
      },
    },

    // Your own sections, with uploaded notes / study material kept as text.
    sections: {
      async list(userId) {
        return db.sections
          .filter((s) => s.userId === userId)
          .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
          .map((s) => ({ ...clone(s), materials: s.materials.map(({ text, ...m }) => m) }))
      },
      async get(userId, id) { return clone(db.sections.find((s) => s.id === id && s.userId === userId) || null) },
      async create(userId, data) {
        const now = new Date().toISOString()
        const s = { id: 'u-' + crypto.randomBytes(5).toString('hex'), userId, ...clone(data), materials: [], createdAt: now, updatedAt: now }
        db.sections.push(s); save()
        return clone(s)
      },
      async update(userId, id, data) {
        const s = db.sections.find((x) => x.id === id && x.userId === userId)
        if (!s) return null
        Object.assign(s, clone(data), { updatedAt: new Date().toISOString() }); save()
        return clone(s)
      },
      async remove(userId, id) {
        const before = db.sections.length
        db.sections = db.sections.filter((x) => !(x.id === id && x.userId === userId))
        save()
        return before !== db.sections.length
      },
      async addMaterial(userId, id, material) {
        const s = db.sections.find((x) => x.id === id && x.userId === userId)
        if (!s) return null
        const m = { id: newId(), ...clone(material), createdAt: new Date().toISOString() }
        s.materials.push(m); save()
        return clone(m)
      },
      async removeMaterial(userId, id, mid) {
        const s = db.sections.find((x) => x.id === id && x.userId === userId)
        if (!s) return false
        const before = s.materials.length
        s.materials = s.materials.filter((m) => m.id !== mid); save()
        return before !== s.materials.length
      },
    },

    shares: {
      async create(doc) {
        const s = { ...clone(doc), createdAt: new Date().toISOString() }
        db.shares.push(s); save()
        return clone(s)
      },
      async get(id) { return clone(db.shares.find((s) => s.id === id) || null) },
      async list(userId) {
        return clone(db.shares.filter((s) => s.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
      },
      async remove(userId, id) {
        const before = db.shares.length
        db.shares = db.shares.filter((s) => !(s.id === id && s.userId === userId))
        save()
        return before !== db.shares.length
      },
    },
  }
}
