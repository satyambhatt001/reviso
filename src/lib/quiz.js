// Quiz mode: the AI turns a section's own questions and answers into multiple-choice questions,
// or (for code) plants a bug in a real solution and asks which edit fixes it.
// Everything the AI sends back is checked here before it's shown.
import { askAI } from './ai.js'
import { parseJsonList } from './resume.js'
import { fullQuestion } from './data.js'
import { shuffle } from './store.jsx'

const FENCE = /```([\w+#-]*)[^\n]*\n([\s\S]*?)```/g
const LANGS = { cpp: 'cpp', 'c++': 'cpp', c: 'c', java: 'java', js: 'javascript', javascript: 'javascript', py: 'python', python: 'python', sql: 'sql', ts: 'typescript' }
const MAX_CODE_LINES = 70

// The first real code block in an answer (skips tiny one-liners and shell snippets).
export function codeOf(q) {
  for (const m of String(q.answer || '').matchAll(FENCE)) {
    const lang = LANGS[(m[1] || '').toLowerCase()] ?? (m[1] ? null : 'cpp')
    const code = m[2].replace(/\s+$/, '')
    const lines = code.split('\n').length
    if (lang && lines >= 5 && lines <= MAX_CODE_LINES) return { language: lang, code }
  }
  return null
}

export const canBugQuiz = (questions) => questions.filter((q) => codeOf(q)).length >= 3

const stripCode = (s) => String(s || '').replace(FENCE, '[code omitted]')

// "change `a` to `b`" → "a"
const oldPart = (opt) => opt.match(/`([^`]+)`/)?.[1] || ''

function cleanOptions(raw, answer) {
  if (!Array.isArray(raw) || raw.length !== 4) return null
  const options = raw.map((o) => String(o ?? '').trim())
  if (options.some((o) => !o) || new Set(options.map((o) => o.toLowerCase())).size !== 4) return null
  const a = Number(answer)
  if (!Number.isInteger(a) || a < 0 || a > 3) return null
  // Shuffle so the right answer isn't always where the model put it.
  const order = shuffle([0, 1, 2, 3])
  return { options: order.map((k) => options[k]), answer: order.indexOf(a) }
}

/**
 * kind: 'concept' | 'bug'
 * Returns [{ q, kind, prompt, code?, language?, options, answer, explanation }]
 */
export async function makeQuiz({ kind, pool, count, section }) {
  const source = kind === 'bug' ? pool.filter((q) => codeOf(q)) : pool
  const picked = shuffle(source).slice(0, count)
  if (!picked.length) throw new Error('No questions to quiz on with these filters.')

  const items =
    kind === 'bug'
      ? picked.map((q) => ({ title: q.question, ...codeOf(q) }))
      : picked.map((q) => ({ question: fullQuestion(q), answer: stripCode(q.answer) || q.answer }))

  const reply = await askAI({
    mode: kind === 'bug' ? 'bug_quiz' : 'quiz',
    context: { section, items },
    messages: [{ role: 'user', content: 'Write the quiz now.' }],
  })

  const out = []
  for (const [k, raw] of parseJsonList(reply).entries()) {
    if (!raw || typeof raw !== 'object') continue
    // match by the id we sent ("1", "2", …); fall back to position
    const n = Number(raw.id) - 1
    const idx = Number.isInteger(n) && n >= 0 && n < picked.length ? n : k
    const q = picked[idx]
    if (!q || out.some((x) => x.q.id === q.id)) continue
    const opts = cleanOptions(raw.options, raw.answer)
    if (!opts) continue
    const explanation = String(raw.explanation || '').trim()

    if (kind === 'bug') {
      const code = String(raw.code || '').replace(/\s+$/, '')
      const original = codeOf(q)?.code || ''
      const fix = opts.options[opts.answer]
      // Drop it if no bug was planted, or the "right" fix quotes code that isn't there.
      if (!code || code.trim() === original.trim()) continue
      if (!oldPart(fix) || !code.includes(oldPart(fix))) continue
      out.push({ q, kind, prompt: String(raw.title || q.question), code, language: String(raw.language || codeOf(q)?.language || 'cpp'), ...opts, explanation })
    } else {
      const prompt = String(raw.question || '').trim()
      if (!prompt) continue
      out.push({ q, kind, prompt, ...opts, explanation })
    }
  }
  if (!out.length) throw new Error("The AI's quiz didn't pass the checks. Try again.")
  return out
}
