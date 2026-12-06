// Spaced repetition with the SM-2 algorithm (the one Anki is based on).
// quality: 0-5. Below 3 means "forgot it", so the card starts over; 3+ means the gap grows by the ease factor.
const DAY = 24 * 60 * 60 * 1000
const AGAIN_DELAY = 10 * 60 * 1000 // a forgotten card comes back in 10 minutes

export function newCard() {
  return { ef: 2.5, interval: 0, reps: 0, due: Date.now(), last: null, lapses: 0 }
}

export function review(card, quality, now = Date.now()) {
  const c = { ...newCard(), ...(card || {}) }
  const q = Math.max(0, Math.min(5, Math.round(quality)))

  if (q < 3) {
    c.reps = 0
    c.interval = 0
    c.lapses = (c.lapses || 0) + 1
    c.due = now + AGAIN_DELAY
  } else {
    c.reps += 1
    if (c.reps === 1) c.interval = 1
    else if (c.reps === 2) c.interval = 6
    else c.interval = Math.round(c.interval * c.ef)
    c.due = now + c.interval * DAY
  }
  // Ease goes down for hard recalls and up for easy ones, never below 1.3.
  c.ef = Math.max(1.3, +(c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2))
  c.last = now
  return c
}

// An interview score (e.g. 7/10 or 3/5) mapped to SM-2 quality.
export function qualityFromScore(score, outOf) {
  const pct = (score / outOf) * 100
  if (pct >= 90) return 5
  if (pct >= 75) return 4
  if (pct >= 60) return 3
  if (pct >= 40) return 2
  if (pct >= 20) return 1
  return 0
}

// Marking a question by hand also puts it on the schedule if it isn't there yet:
// "revisit" is due now, "known" comes back in a few days to check it stuck.
export function seedFromStatus(s, now = Date.now()) {
  if (s === 'revise') return { ...newCard(), due: now }
  if (s === 'known') return { ...newCard(), reps: 1, interval: 3, due: now + 3 * DAY }
  return null
}

export { DAY }
