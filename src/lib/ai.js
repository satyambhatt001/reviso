import { useEffect, useState } from 'react'

const CODE_KEY = 'reviso:ai-code'

export const getAccessCode = () => {
  try {
    return localStorage.getItem(CODE_KEY) || ''
  } catch {
    return ''
  }
}
export const setAccessCode = (c) => {
  try {
    localStorage.setItem(CODE_KEY, c)
  } catch {
    /* ignore */
  }
}

let statusPromise = null
export function fetchAIStatus(force = false) {
  if (!statusPromise || force) {
    statusPromise = fetch('/api/chat')
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .catch(() => ({ enabled: false, offline: true }))
  }
  return statusPromise
}

export function useAIStatus() {
  const [status, setStatus] = useState(null)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let alive = true
    fetchAIStatus(tick > 0).then((s) => alive && setStatus(s))
    return () => {
      alive = false
    }
  }, [tick])
  return [status, () => setTick((t) => t + 1)] // status is null while loading
}

export class AIError extends Error {
  constructor(message, status, needsCode) {
    super(message)
    this.status = status
    this.needsCode = needsCode
  }
}

/** mode: 'tutor' | 'explain' | 'generate' | 'evaluate' */
export async function askAI({ mode, context, messages }) {
  let r
  try {
    r = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-access-code': getAccessCode() },
      body: JSON.stringify({ mode, context, messages }),
    })
  } catch {
    throw new AIError('Network error. Check your connection.', 0)
  }
  const data = await r.json().catch(() => ({}))
  if (!r.ok) throw new AIError(data.error || `AI request failed (${r.status})`, r.status, data.needsCode)
  return data.reply || ''
}

/** Pulls "SCORE: 7/10" (or "SCORE: 4/5") out of an evaluation reply. */
export function parseScore(text) {
  const m = text.match(/^\s*\**\s*SCORE\s*:?\s*\**\s*(\d+(?:\.\d+)?)\s*\/\s*(10|5)\**\s*$/im)
  if (!m) return { score: null, body: text }
  const outOf = Number(m[2])
  const score = Math.max(0, Math.min(outOf, Math.round(parseFloat(m[1]))))
  return { score, outOf, body: text.replace(m[0], '').trim() }
}
