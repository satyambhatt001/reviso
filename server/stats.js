// Turns a user's interview attempts and activity log into dashboard numbers.
const DAY = 24 * 60 * 60 * 1000

// Calendar day in the user's own time zone. tzOffset is minutes, as from Date#getTimezoneOffset().
export function dayKey(ts, tzOffset = 0) {
  return new Date(new Date(ts).getTime() - tzOffset * 60 * 1000).toISOString().slice(0, 10)
}

const pct = (a) => (a.score / a.outOf) * 100
const avg = (xs) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null)
const round = (x) => (x == null ? null : Math.round(x))

export function streak(activity = {}, tzOffset = 0, now = Date.now()) {
  const has = (t) => (activity[dayKey(t, tzOffset)] || 0) > 0
  // Today not done yet doesn't break the streak; it just isn't counted.
  let t = has(now) ? now : now - DAY
  let n = 0
  while (has(t)) { n++; t -= DAY }
  return n
}

export function buildStats(attempts, activity = {}, tzOffset = 0, now = Date.now()) {
  const scored = attempts.filter((a) => a.outOf > 0)

  // Average score per day for the last 30 days.
  const byDay = {}
  for (const a of scored) (byDay[dayKey(a.createdAt, tzOffset)] ||= []).push(pct(a))
  const trend = []
  for (let i = 29; i >= 0; i--) {
    const d = dayKey(now - i * DAY, tzOffset)
    trend.push({ day: d, avg: round(avg(byDay[d] || [])), count: (byDay[d] || []).length })
  }

  const bySection = {}
  for (const a of scored) (bySection[a.section || 'other'] ||= []).push(pct(a))
  const sections = Object.entries(bySection)
    .map(([section, xs]) => ({ section, avg: round(avg(xs)), count: xs.length }))
    .sort((a, b) => a.avg - b.avg)

  // Same question answered several times: judge it on its average.
  const byQ = {}
  for (const a of scored) {
    const k = a.qid || a.question
    const e = (byQ[k] ||= { qid: a.qid || null, question: a.question, section: a.section, scores: [], last: a.createdAt })
    e.scores.push(pct(a))
    if (a.createdAt > e.last) e.last = a.createdAt
  }
  const weakest = Object.values(byQ)
    .map((e) => ({ qid: e.qid, question: e.question, section: e.section, avg: round(avg(e.scores)), count: e.scores.length, last: e.last }))
    .filter((e) => e.avg < 70)
    .sort((a, b) => a.avg - b.avg || b.count - a.count)
    .slice(0, 8)

  const bySession = {}
  for (const a of attempts) (bySession[a.sessionId] ||= []).push(a)
  const sessions = Object.entries(bySession)
    .map(([sessionId, rows]) => ({
      sessionId,
      mode: rows[0].mode,
      source: rows[0].source || null,
      startedAt: rows.reduce((m, r) => (r.createdAt < m ? r.createdAt : m), rows[0].createdAt),
      count: rows.length,
      avg: round(avg(rows.filter((r) => r.outOf > 0).map(pct))),
      sections: [...new Set(rows.map((r) => r.section).filter(Boolean))],
    }))
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt))

  const days = Object.entries(activity)
    .filter(([d]) => d >= dayKey(now - 83 * DAY, tzOffset))
    .map(([day, count]) => ({ day, count }))

  return {
    totals: {
      answers: scored.length,
      sessions: sessions.length,
      avg: round(avg(scored.map(pct))),
      streak: streak(activity, tzOffset, now),
      activeDays: Object.keys(activity).length,
    },
    trend,
    sections,
    weakest,
    sessions: sessions.slice(0, 20),
    activity: days,
  }
}
