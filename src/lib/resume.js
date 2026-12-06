import { useSyncExternalStore } from 'react'
import { slugify } from './parser.js'

// The resume text and the questions saved from it stay in this browser only.
const RESUME_KEY = 'reviso:resume'
const SAVED_KEY = 'reviso:resume-questions'

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage blocked; it just won't persist */
  }
}

// One shared copy for the whole app (and kept in sync across tabs).
// It is only written when something actually changes, so a component that
// mounted earlier can never overwrite a newer resume with an old or empty one.
let snapshot = { resume: read(RESUME_KEY, null), saved: read(SAVED_KEY, []) }
const listeners = new Set()
const emit = () => listeners.forEach((l) => l())

function update(patch) {
  snapshot = { ...snapshot, ...patch }
  if ('resume' in patch) write(RESUME_KEY, snapshot.resume)
  if ('saved' in patch) write(SAVED_KEY, snapshot.saved)
  emit()
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === RESUME_KEY || e.key === SAVED_KEY || e.key === null) {
      snapshot = { resume: read(RESUME_KEY, null), saved: read(SAVED_KEY, []) }
      emit()
    }
  })
}

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

// For account sync, which runs outside React components.
export const getResumeState = () => snapshot
export const replaceResumeState = ({ resume, saved }) => update({ resume: resume ?? null, saved: saved ?? [] })
export const subscribeResume = subscribe

export function useResume() {
  const { resume, saved } = useSyncExternalStore(subscribe, () => snapshot)

  const setResume = (value) => update({ resume: value })

  const addQuestions = (items) => {
    const have = new Set(snapshot.saved.map((q) => q.id))
    const added = items
      .map((it) => ({
        id: `resume--${slugify(it.question)}`,
        section: 'resume',
        question: it.question,
        answer: [
          it.answer && `**Suggested answer**\n\n${it.answer}`,
          it.tips?.length && `**Tips**\n\n${it.tips.map((t) => `- ${t.replace(/^[-*]\s*/, '')}`).join('\n')}`,
          it.why && `*Why they ask:* ${it.why}`,
        ]
          .filter(Boolean)
          .join('\n\n'),
        tags: ['resume'],
        difficulty: null,
        important: false,
        hints: [],
        asked: [],
        prompt: '',
      }))
      .filter((q) => !have.has(q.id))
    update({ saved: [...snapshot.saved, ...added].map((q, i) => ({ ...q, index: i })) })
  }

  const removeQuestion = (id) =>
    update({ saved: snapshot.saved.filter((q) => q.id !== id).map((q, i) => ({ ...q, index: i })) })

  return { resume, setResume, saved, addQuestions, removeQuestion }
}

// pdf.js is loaded from a CDN only when someone uploads a PDF, so it adds nothing to the normal bundle.
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build'

export async function extractPdfText(file) {
  let pdfjs
  try {
    pdfjs = await import(/* @vite-ignore */ `${PDFJS}/pdf.min.mjs`)
  } catch {
    throw new Error("Couldn't load the PDF reader (are you offline?). Paste the resume text instead.")
  }
  pdfjs.GlobalWorkerOptions.workerSrc = `${PDFJS}/pdf.worker.min.mjs`
  const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise
  const pages = []
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i)
    const content = await page.getTextContent()
    // rebuild lines using the y position of each text run
    let lastY = null
    let line = ''
    const lines = []
    for (const item of content.items) {
      const y = item.transform?.[5]
      if (lastY !== null && y !== undefined && Math.abs(y - lastY) > 2) {
        lines.push(line.trim())
        line = ''
      }
      if (!item.str) continue
      line += (line && !line.endsWith(' ') && !item.str.startsWith(' ') ? ' ' : '') + item.str
      lastY = y
    }
    if (line.trim()) lines.push(line.trim())
    pages.push(lines.filter(Boolean).join('\n'))
  }
  return pages.join('\n\n').replace(/[ \t]+/g, ' ').trim()
}

// Same clean-up as below, but returns the raw objects (used for questions made from notes).
export function parseJsonList(text) {
  const cleaned = text.replace(/```(?:json)?/gi, '')
  const start = cleaned.indexOf('[')
  const end = cleaned.lastIndexOf(']')
  if (start === -1 || end <= start) throw new Error("The AI didn't return a list. Try again.")
  const raw = cleaned.slice(start, end + 1)
  let arr
  try {
    arr = JSON.parse(raw)
  } catch {
    try {
      arr = JSON.parse(raw.replace(/([{,]\s*)([A-Za-z_]\w*)\s*:/g, '$1"$2":').replace(/,\s*([}\]])/g, '$1'))
    } catch {
      throw new Error("The AI's reply came back garbled. Try again.")
    }
  }
  if (!Array.isArray(arr)) throw new Error("The AI didn't return a list. Try again.")
  return arr
}

// Models sometimes wrap JSON in ``` fences or add a sentence before it.
export function parseJsonArray(text) {
  const cleaned = text.replace(/```(?:json)?/gi, '')
  const start = cleaned.indexOf('[')
  const end = cleaned.lastIndexOf(']')
  if (start === -1 || end <= start) throw new Error("The AI didn't return a list. Try again.")
  const raw = cleaned.slice(start, end + 1)
  let arr
  try {
    arr = JSON.parse(raw)
  } catch {
    // smaller models sometimes write JS-style objects: unquoted keys, trailing commas
    try {
      arr = JSON.parse(raw.replace(/([{,]\s*)([A-Za-z_]\w*)\s*:/g, '$1"$2":').replace(/,\s*([}\]])/g, '$1'))
    } catch {
      throw new Error("The AI's reply came back garbled. Click generate again.")
    }
  }
  if (!Array.isArray(arr)) throw new Error("The AI didn't return a list. Try again.")
  // some models return "answer" as a list of bullet strings instead of one markdown string
  const toText = (v, bullets) =>
    Array.isArray(v) ? v.map((x) => (bullets ? `- ${String(x).replace(/^[-*]\s*/, '')}` : String(x))).join(bullets ? '\n' : ' ') : v ? String(v) : ''
  return arr
    .filter((x) => x && typeof x.question === 'string' && x.question.trim())
    .map((x) => ({
      question: x.question.trim(),
      why: toText(x.why, false),
      answer: toText(x.answer, false),
      tips: Array.isArray(x.tips) ? x.tips.map(String) : x.tips ? [String(x.tips)] : [],
    }))
}
