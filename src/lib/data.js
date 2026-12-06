import { SECTIONS } from '../sections.js'
import { parseQuestions } from './parser.js'

// Vite bundles every markdown file in src/content at build time.
const files = import.meta.glob('../content/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const byFile = {}
for (const [path, raw] of Object.entries(files)) {
  const id = path.split('/').pop().replace(/\.md$/, '')
  byFile[id] = raw
}

const extraIds = Object.keys(byFile).filter((id) => !SECTIONS.some((s) => s.id === id))

const extra = extraIds.map((id) => {
  const name = id.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return { id, name, full: name, blurb: '' }
})

// Public sections are bundled. Private ones (server/private/) are fetched from the server
// after the owner signs in, and added after the public ones with setPrivateSections().
export const sections = [...SECTIONS, ...extra].map((s) => ({
  ...s,
  questions: parseQuestions(byFile[s.id] || '', s.id),
}))

// Questions saved from the Resume page live in localStorage, not in a .md file.
// They still need a section entry so lists and flashcards can label them.
export const RESUME_SECTION = { id: 'resume', name: 'Resume', full: 'My resume', blurb: '', questions: [] }

// These stay the same objects for the whole session (other modules hold references to them);
// setPrivateSections() updates them in place.
export const sectionMap = {}
export const allQuestions = []
export const questionMap = {}

function reindex() {
  for (const k of Object.keys(sectionMap)) delete sectionMap[k]
  for (const s of [...sections, RESUME_SECTION]) sectionMap[s.id] = s
  allQuestions.length = 0
  allQuestions.push(...sections.flatMap((s) => s.questions))
  for (const k of Object.keys(questionMap)) delete questionMap[k]
  for (const q of allQuestions) questionMap[q.id] = q
}
reindex()

// Sections that arrive after sign-in, kept after the built-in ones:
//   private: the owner's own sections (GET /api/v1/private), parsed from markdown
//   mine:    sections any user made themselves; their questions come from the account
let privateList = []
let mineList = []
function rebuild() {
  for (let i = sections.length - 1; i >= 0; i--) if (sections[i].private || sections[i].mine) sections.splice(i, 1)
  sections.push(...privateList, ...mineList)
  reindex()
}

// list: [{ id, name, full, blurb, raw }], or [] to remove them (sign-out).
export function setPrivateSections(list) {
  privateList = list.map(({ raw, ...meta }) => ({ ...meta, private: true, questions: parseQuestions(raw, meta.id) }))
  rebuild()
}

// list: [{ id, name, full, blurb, materials, questions }], or [] on sign-out.
export function setUserSections(list) {
  mineList = list.map((s) => ({ ...s, mine: true }))
  rebuild()
}

// The question title plus the full statement, for search and for the AI.
export const fullQuestion = (q) => (q.prompt ? `${q.question}\n\n${q.prompt}` : q.question)
