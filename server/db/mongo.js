// MongoDB store (Mongoose). Same methods as file.js.
// The connection is cached on globalThis so warm serverless invocations reuse it.
import mongoose from 'mongoose'
import crypto from 'node:crypto'

const { Schema } = mongoose
const ObjectId = Schema.Types.ObjectId

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, default: '' },
    passwordHash: { type: String, required: true },
    resume: { type: Schema.Types.Mixed, default: null },
    resumeQuestions: { type: [Schema.Types.Mixed], default: [] },
    activity: { type: Map, of: Number, default: {} }, // 'YYYY-MM-DD' -> answers + reviews that day
    verified: { type: Boolean, default: false }, // email confirmed with a one-time code
    otp: { type: Schema.Types.Mixed, default: null }, // { hash, expires, tries, sentAt, sends[] }
  },
  { timestamps: true, minimize: false },
)

// One document per (user, question): revision status, star, and spaced-repetition state.
const progressSchema = new Schema(
  {
    userId: { type: ObjectId, ref: 'User', required: true },
    qid: { type: String, required: true },
    s: { type: String, enum: ['known', 'revise'] },
    star: Boolean,
    at: Number,
    sr: {
      ef: Number, // ease factor
      interval: Number, // days
      reps: Number,
      due: Number, // ms timestamp
      last: Number,
      lapses: Number,
    },
  },
  { minimize: true },
)
progressSchema.index({ userId: 1, qid: 1 }, { unique: true })
progressSchema.index({ userId: 1, 'sr.due': 1 })

// One scored answer from a typed or voice interview.
const attemptSchema = new Schema(
  {
    userId: { type: ObjectId, ref: 'User', required: true },
    sessionId: { type: String, required: true },
    mode: { type: String, enum: ['typed', 'voice'], required: true },
    source: String,
    qid: String,
    section: String,
    question: { type: String, required: true },
    answer: String,
    score: { type: Number, required: true },
    outOf: { type: Number, required: true },
    feedback: String,
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)
attemptSchema.index({ userId: 1, createdAt: -1 })
attemptSchema.index({ userId: 1, sessionId: 1 })

const questionSchema = new Schema(
  {
    userId: { type: ObjectId, ref: 'User', required: true, index: true },
    section: { type: String, required: true },
    group: String,
    question: { type: String, required: true },
    answer: { type: String, default: '' },
    difficulty: String,
    tags: [String],
    frequency: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
  },
  { timestamps: true },
)

// A section you made yourself. Uploaded notes are kept as text inside it.
const materialSchema = new Schema(
  {
    _id: { type: String },
    name: { type: String, required: true },
    kind: { type: String, enum: ['md', 'txt', 'pdf', 'paste'], default: 'txt' },
    size: Number,
    text: { type: String, default: '' },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)
const sectionSchema = new Schema(
  {
    _id: { type: String }, // 'u-' + random, so it can't clash with built-in section ids
    userId: { type: ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true },
    blurb: { type: String, default: '' },
    materials: { type: [materialSchema], default: [] },
  },
  { timestamps: true },
)

// A frozen copy of one interview session, readable by anyone with the link.
const shareSchema = new Schema(
  {
    _id: { type: String },
    userId: { type: ObjectId, ref: 'User', required: true, index: true },
    sessionId: String,
    title: String,
    author: String,
    report: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

const model = (name, schema) => mongoose.models[name] || mongoose.model(name, schema)
const User = model('User', userSchema)
const Progress = model('Progress', progressSchema)
const Attempt = model('Attempt', attemptSchema)
const Question = model('Question', questionSchema)
const Share = model('Share', shareSchema)
const Section = model('Section', sectionSchema)

// Plain objects with string ids and ISO dates, the same shape the file store returns.
function out(doc) {
  if (!doc) return null
  const o = doc.toObject ? doc.toObject({ versionKey: false }) : { ...doc }
  if (o._id !== undefined) { o.id = String(o._id); delete o._id }
  delete o.__v
  if (o.userId) o.userId = String(o.userId)
  if (o.activity instanceof Map) o.activity = Object.fromEntries(o.activity)
  for (const k of ['createdAt', 'updatedAt']) if (o[k] instanceof Date) o[k] = o[k].toISOString()
  return o
}

const randomHex = (n) => crypto.randomBytes(n).toString('hex')
const material = (m) => {
  const { _id, ...rest } = m
  return { id: String(_id), ...rest, ...(rest.createdAt instanceof Date ? { createdAt: rest.createdAt.toISOString() } : {}) }
}

export async function connectMongo(uri) {
  const g = globalThis
  if (g.__revisoMongo && g.__revisoMongoUri !== uri) {
    // the connection string changed (e.g. .env edited during development): reconnect
    g.__revisoMongo = null
    await mongoose.disconnect().catch(() => {})
  }
  if (!g.__revisoMongo) {
    g.__revisoMongoUri = uri
    mongoose.set('strictQuery', true)
    g.__revisoMongo = mongoose.connect(uri, { serverSelectionTimeoutMS: 8000, maxPoolSize: 5 }).catch((e) => {
      g.__revisoMongo = null // let the next request retry
      throw e
    })
  }
  await g.__revisoMongo
}

export function createMongoStore() {
  return {
    kind: 'mongo',

    users: {
      async create(data) { return out(await User.create(data)) },
      async findByEmail(email) { return out(await User.findOne({ email })) },
      async findById(id) {
        if (!mongoose.isValidObjectId(id)) return null
        return out(await User.findById(id))
      },
      async update(id, patch) { return out(await User.findByIdAndUpdate(id, { $set: patch }, { new: true })) },
      async bumpActivity(id, day) { await User.updateOne({ _id: id }, { $inc: { [`activity.${day}`]: 1 } }) },
    },

    progress: {
      async list(userId) { return (await Progress.find({ userId }).lean()).map(out) },
      async get(userId, qid) { return out(await Progress.findOne({ userId, qid }).lean()) },
      async upsert(userId, qid, patch) {
        const $set = {}
        const $unset = {}
        for (const [k, v] of Object.entries(patch)) {
          if (v === null) $unset[k] = ''
          else $set[k] = v
        }
        const update = {}
        if (Object.keys($set).length) update.$set = $set
        if (Object.keys($unset).length) update.$unset = $unset
        return out(await Progress.findOneAndUpdate({ userId, qid }, update, { upsert: true, new: true, lean: true }))
      },
    },

    attempts: {
      async insert(doc) { return out(await Attempt.create(doc)) },
      async list(userId, { sessionId, limit } = {}) {
        const q = Attempt.find(sessionId ? { userId, sessionId } : { userId }).sort({ createdAt: -1 })
        if (limit) q.limit(limit)
        return (await q.lean()).map(out)
      },
      async removeSession(userId, sessionId) {
        return (await Attempt.deleteMany({ userId, sessionId })).deletedCount
      },
    },

    questions: {
      async list(userId) { return (await Question.find({ userId }).sort({ createdAt: 1 }).lean()).map(out) },
      async create(userId, data) { return out(await Question.create({ ...data, userId })) },
      async createMany(userId, items) {
        return (await Question.insertMany(items.map((d) => ({ ...d, userId })))).map(out)
      },
      async removeBySection(userId, section) {
        return (await Question.deleteMany({ userId, section })).deletedCount
      },
      async update(userId, id, data) {
        if (!mongoose.isValidObjectId(id)) return null
        return out(await Question.findOneAndUpdate({ _id: id, userId }, { $set: data }, { new: true, lean: true }))
      },
      async remove(userId, id) {
        if (!mongoose.isValidObjectId(id)) return false
        return (await Question.deleteOne({ _id: id, userId })).deletedCount > 0
      },
    },

    sections: {
      async list(userId) {
        const rows = await Section.find({ userId }).select('-materials.text').sort({ createdAt: 1 }).lean()
        return rows.map((s) => ({ ...out(s), materials: (s.materials || []).map(material) }))
      },
      async get(userId, id) {
        const s = await Section.findOne({ _id: id, userId }).lean()
        return s ? { ...out(s), materials: (s.materials || []).map(material) } : null
      },
      async create(userId, data) {
        const s = await Section.create({ _id: 'u-' + randomHex(5), userId, ...data })
        return { ...out(s), materials: [] }
      },
      async update(userId, id, data) {
        const s = await Section.findOneAndUpdate({ _id: id, userId }, { $set: data }, { new: true }).select('-materials.text').lean()
        return s ? { ...out(s), materials: (s.materials || []).map(material) } : null
      },
      async remove(userId, id) { return (await Section.deleteOne({ _id: id, userId })).deletedCount > 0 },
      async addMaterial(userId, id, m) {
        const doc = { _id: randomHex(12), ...m, createdAt: new Date() }
        const res = await Section.updateOne({ _id: id, userId }, { $push: { materials: doc } })
        return res.matchedCount ? material(doc) : null
      },
      async removeMaterial(userId, id, mid) {
        const res = await Section.updateOne({ _id: id, userId }, { $pull: { materials: { _id: mid } } })
        return res.modifiedCount > 0
      },
    },

    shares: {
      async create({ id, ...rest }) { return out(await Share.create({ _id: id, ...rest })) },
      async get(id) { return out(await Share.findById(id).lean()) },
      async list(userId) { return (await Share.find({ userId }).sort({ createdAt: -1 }).lean()).map(out) },
      async remove(userId, id) { return (await Share.deleteOne({ _id: id, userId })).deletedCount > 0 },
    },
  }
}
