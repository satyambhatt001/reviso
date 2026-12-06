// Turns a section markdown file into a list of questions.
//
// Format:
//   ## Question text goes here
//   @difficulty: easy | medium | hard
//   @tags: pointers, memory
//   @frequency: high | medium | low      (optional, how often it's asked; default medium)
//   @hint: optional nudge, shown before the answer (repeat the line for more hints)
//   @asked: Google, Microsoft             (optional, companies that asked it)
//
// For puzzles, put the full statement first, then a line with <!-- answer -->.
// Everything above that line is always shown; everything below is the answer.
//   Answer in normal markdown (lists, tables, code blocks ...)
//
// Anything before the first "## " heading is ignored.
// A "# Heading" line starts a subsection: every question after it belongs to that group.
// "## " lines inside ``` code fences are treated as code, not questions.

export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

const META_RE = /^@(\w+)\s*:\s*(.*)$/
const DIFFS = ['easy', 'medium', 'hard']

export function parseQuestions(raw, sectionId) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n')
  const out = []
  const seen = new Map()
  let cur = null
  let inFence = false
  let group = null
  const groupCounts = {}

  const flush = () => {
    if (!cur) return
    const body = cur.body.join('\n')
    const split = body.split(/^\s*<!--\s*answer\s*-->\s*$/im)
    const prompt = split.length > 1 ? split[0].trim() : ''
    const answer = (split.length > 1 ? split.slice(1).join('\n') : body).trim()
    let base = `${sectionId}--${slugify(cur.question) || 'q'}`
    const n = seen.get(base) || 0
    seen.set(base, n + 1)
    const id = n ? `${base}-${n + 1}` : base
    const g = cur.group || ''
    groupCounts[g] = (groupCounts[g] || 0) + 1
    out.push({
      id,
      group: cur.group,
      groupIndex: groupCounts[g],
      section: sectionId,
      question: cur.question,
      answer,
      difficulty: DIFFS.includes((cur.meta.difficulty || '').toLowerCase()) ? cur.meta.difficulty.toLowerCase() : null,
      tags: (cur.meta.tags || '')
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      important: /^(true|yes|1)$/i.test(cur.meta.important || ''),
      // how often it's asked: high | medium | low (sections list the most asked first)
      frequency: ['high', 'medium', 'low'].includes((cur.meta.frequency || '').toLowerCase())
        ? cur.meta.frequency.toLowerCase()
        : /^(true|yes|1)$/i.test(cur.meta.important || '') ? 'high' : 'medium',
      hints: cur.hints,
      asked: (cur.meta.asked || '').split(',').map((c) => c.trim()).filter(Boolean),
      prompt,
      index: out.length,
    })
  }

  for (const line of lines) {
    const isFence = /^\s*(```|~~~)/.test(line)

    if (!inFence && /^#\s+\S/.test(line)) {
      flush()
      cur = null
      group = line.replace(/^#\s+/, '').trim()
      continue
    }
    if (!inFence && /^##\s+/.test(line) && !/^###/.test(line)) {
      flush()
      cur = { question: line.replace(/^##\s+/, '').trim(), body: [], meta: {}, hints: [], group }
      continue
    }
    if (isFence) inFence = !inFence
    if (!cur) continue

    if (!inFence && !isFence) {
      const m = line.trim().match(META_RE)
      if (m) {
        const key = m[1].toLowerCase()
        if (key === 'hint') cur.hints.push(m[2].trim())
        else cur.meta[key] = m[2].trim()
        continue
      }
    }
    cur.body.push(line)
  }
  flush()
  return out
}
