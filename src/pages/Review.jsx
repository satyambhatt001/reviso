import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api.js'
import { useAccount, toQuestion } from '../lib/account.jsx'
import { useStore } from '../lib/store.jsx'
import { questionMap, sectionMap } from '../lib/data.js'
import { getResumeState } from '../lib/resume.js'
import Markdown from '../components/Markdown.jsx'
import InlineText from '../components/InlineText.jsx'
import NeedAccount from '../components/NeedAccount.jsx'

// SM-2 quality for each button.
const GRADES = [
  { q: 1, label: 'Forgot', hint: 'again in 10 min', cls: 'lo' },
  { q: 3, label: 'Hard', hint: 'shorter gap', cls: 'mid' },
  { q: 4, label: 'Good', hint: 'normal gap', cls: 'hi' },
  { q: 5, label: 'Easy', hint: 'longer gap', cls: 'hi' },
]

const days = (n) => (n <= 1 ? 'tomorrow' : `in ${n} days`)

export default function Review() {
  const { user, review, refreshReview, custom } = useAccount()
  const { markStatus } = useStore()
  const [queue, setQueue] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [done, setDone] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  // Built-in questions, your own ones, and saved resume questions can all be scheduled.
  const lookup = useMemo(() => {
    const m = { ...questionMap }
    custom.forEach((c, i) => {
      const q = toQuestion(c, i)
      m[q.id] = q
    })
    for (const q of getResumeState().saved) m[q.id] = q
    return m
  }, [custom])

  useEffect(() => {
    if (!user) return
    refreshReview().then((r) => r && setQueue(r.due.map((d) => d.qid)))
  }, [user, refreshReview])

  const items = (queue || []).filter((id) => lookup[id])
  const q = items[0] ? lookup[items[0]] : null

  const grade = async (quality) => {
    if (!q || busy) return
    setBusy(true)
    setError(null)
    try {
      const { item } = await api.post(`/review/${encodeURIComponent(q.id)}`, { quality })
      markStatus(q.id, item.s)
      setDone((d) => [...d, { q, quality, interval: item.sr.interval }])
      // a forgotten card goes to the back of today's queue
      setQueue((qs) => {
        const rest = qs.filter((id) => id !== q.id)
        return quality < 3 ? [...rest, q.id] : rest
      })
      setRevealed(false)
      refreshReview()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    const onKey = (e) => {
      if (/input|textarea|select/i.test(document.activeElement?.tagName)) return
      if (!q) return
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault()
        setRevealed(true)
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        grade(GRADES[Number(e.key) - 1].q)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!user) return <NeedAccount what="today's revision" />
  if (queue === null) return <div className="page narrow"><p className="muted">Loading…</p></div>

  if (!q) {
    const next = review?.nextDue && Number.isFinite(review.nextDue) ? new Date(review.nextDue) : null
    return (
      <div className="page narrow">
        <h1>Today's revision</h1>
        {done.length > 0 ? (
          <p className="lede">Done for now: {done.length} reviewed. Come back tomorrow and keep the streak going.</p>
        ) : review?.scheduled ? (
          <p className="lede">Nothing is due right now.</p>
        ) : (
          <p className="lede">Nothing is scheduled yet.</p>
        )}
        {next && (
          <p className="muted">
            Next one is due {next.toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}
            {review.upcomingWeek > 0 && ` · ${review.upcomingWeek} in the next 7 days`}.
          </p>
        )}
        <div className="explain">
          <h3>How questions get here</h3>
          <ul>
            <li>Mark a question <strong>Revisit later</strong>: it's due right away.</li>
            <li>Mark it <strong>I know this</strong>: it comes back in 3 days to check it stuck.</li>
            <li>Answer it in an <Link to="/ai">AI interview</Link>: the score sets when you see it next.</li>
          </ul>
          <p className="muted small">
            Each time you remember a question the gap grows (1 day, 6 days, then longer); if you forget it, it starts over. This is the SM-2 spaced-repetition algorithm.
          </p>
        </div>
        {done.length > 0 && <ReviewedList done={done} />}
      </div>
    )
  }

  return (
    <div className="page narrow review-page">
      <div className="fc-meta">
        <span>
          Today's revision · {items.length} left
          {done.length > 0 && ` · ${done.length} done`}
        </span>
        <span className="muted small">{sectionMap[q.section]?.name || (q.custom ? 'My question' : '')}</span>
      </div>
      <div className="review-card">
        <h2>
          <InlineText text={q.question} />
        </h2>
        {q.prompt && <Markdown>{q.prompt}</Markdown>}
        {!revealed ? (
          <>
            <p className="muted">Say the answer out loud first, then check.</p>
            <button className="btn primary" onClick={() => setRevealed(true)}>
              Show answer <kbd>space</kbd>
            </button>
          </>
        ) : (
          <>
            <div className="review-answer">
              <Markdown>{q.answer || '_No answer written for this one._'}</Markdown>
            </div>
            <p className="small muted">How well did you remember it?</p>
            <div className="grades">
              {GRADES.map((g, i) => (
                <button key={g.q} className={`grade ${g.cls}`} onClick={() => grade(g.q)} disabled={busy}>
                  <strong>{g.label}</strong>
                  <span className="small muted">{g.hint}</span>
                  <kbd>{i + 1}</kbd>
                </button>
              ))}
            </div>
          </>
        )}
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  )
}

function ReviewedList({ done }) {
  return (
    <section className="panel">
      <h2>Reviewed this session</h2>
      <ul className="plain-list">
        {done.map((d, i) => (
          <li key={i}>
            <InlineText text={d.q.question} />{' '}
            <span className="muted small">
              · {d.quality < 3 ? 'forgot, back in 10 min' : `next ${days(d.interval)}`}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
