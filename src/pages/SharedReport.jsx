import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../lib/api.js'
import { sectionMap } from '../lib/data.js'
import Markdown from '../components/Markdown.jsx'
import InlineText from '../components/InlineText.jsx'

const tone = (pct) => (pct >= 75 ? 'hi' : pct >= 50 ? 'mid' : 'lo')

// Public page for a shared interview report: /r/:id. Works without signing in.
export default function SharedReport() {
  const { id } = useParams()
  const [share, setShare] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    api
      .get(`/shares/${encodeURIComponent(id)}`)
      .then((r) => setShare(r.share))
      .catch((e) => setError(e.message))
  }, [id])

  if (error) {
    return (
      <div className="page narrow">
        <h1>Report not found</h1>
        <p className="lede">{error}</p>
        <Link to="/">Go to Reviso</Link>
      </div>
    )
  }
  if (!share) return <div className="page narrow"><p className="muted">Loading…</p></div>

  const r = share.report
  const date = new Date(r.startedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div className="page narrow report">
      <p className="muted small">Shared interview report</p>
      <h1>{share.title}</h1>
      <p className="lede">
        {share.author ? `${share.author} · ` : ''}
        {date} · average <strong className={`score ${tone(r.avg)}`}>{r.avg}%</strong>
      </p>
      <ol className="report-rounds">
        {r.rounds.map((x, i) => (
          <li key={i} className="panel">
            <div className="attempt-q">
              <h3>
                <InlineText text={x.question.split('\n\n')[0]} />
              </h3>
              <span className={`score ${tone((x.score / x.outOf) * 100)}`}>
                {x.score}/{x.outOf}
              </span>
            </div>
            {x.section && sectionMap[x.section] && <p className="muted small">{sectionMap[x.section].full}</p>}
            {x.answer != null && x.answer !== '' && (
              <>
                <h4>Answer</h4>
                <p className="pre">{x.answer}</p>
              </>
            )}
            {x.feedback && (
              <>
                <h4>Interviewer feedback</h4>
                <Markdown>{x.feedback}</Markdown>
              </>
            )}
          </li>
        ))}
      </ol>
      <p className="muted small">
        Scored by an AI interviewer in <Link to="/">Reviso</Link>, an interview revision app.
      </p>
    </div>
  )
}
