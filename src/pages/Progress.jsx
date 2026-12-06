import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api.js'
import { useAccount } from '../lib/account.jsx'
import { sectionMap, questionMap } from '../lib/data.js'
import { TrendChart, SectionBars, ActivityGrid } from '../components/Charts.jsx'
import ShareSession from '../components/ShareSession.jsx'
import InlineText from '../components/InlineText.jsx'
import Markdown from '../components/Markdown.jsx'
import NeedAccount from '../components/NeedAccount.jsx'

const nameOf = (id) => sectionMap[id]?.name || (id === 'other' ? 'Other' : id)
const when = (iso) => new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
const localToday = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const tone = (pct) => (pct == null ? '' : pct >= 75 ? 'hi' : pct >= 50 ? 'mid' : 'lo')

export default function Progress() {
  const { user, review } = useAccount()
  const [stats, setStats] = useState(null)
  const [shares, setShares] = useState([])
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    try {
      const [s, sh] = await Promise.all([api.get('/attempts/stats'), api.get('/shares')])
      setStats(s)
      setShares(sh.shares)
      setError(null)
    } catch (e) {
      setError(e.message)
    }
  }, [])

  useEffect(() => {
    if (user) load()
  }, [user, load])

  if (!user) return <NeedAccount what="your interview history and progress" />

  return (
    <div className="page progress-page">
      <h1>Progress</h1>
      <p className="lede">Every scored interview answer, how you're trending, and what to work on next.</p>
      {error && <p className="error">{error}</p>}
      {!stats ? (
        !error && <p className="muted">Loading…</p>
      ) : (
        <>
          <div className="tiles">
            <Tile label="Answers scored" value={stats.totals.answers} />
            <Tile label="Mock interviews" value={stats.totals.sessions} />
            <Tile label="Average score" value={stats.totals.avg == null ? '–' : `${stats.totals.avg}%`} />
            <Tile label="Day streak" value={stats.totals.streak} />
            <Tile
              label="Due for review"
              value={review?.dueCount ?? '–'}
              link={review?.dueCount ? <Link to="/review">Start →</Link> : null}
            />
          </div>

          {stats.totals.answers === 0 ? (
            <div className="empty">
              <p>No interview answers yet. Do a typed or voice mock interview and your scores will show up here.</p>
              <Link to="/ai">Start an AI interview</Link>
            </div>
          ) : (
            <>
              <section className="panel">
                <h2>Average score, last 30 days</h2>
                <TrendChart data={stats.trend} />
              </section>

              <div className="two-col">
                <section className="panel">
                  <h2>By section</h2>
                  <p className="muted small">Weakest first. The number after the dot is how many answers.</p>
                  <SectionBars rows={stats.sections} nameOf={nameOf} />
                </section>
                <section className="panel">
                  <h2>Needs work</h2>
                  {stats.weakest.length === 0 ? (
                    <p className="muted">Nothing under 70% on average. Nice.</p>
                  ) : (
                    <ol className="weak-list">
                      {stats.weakest.map((w) => (
                        <li key={w.qid || w.question}>
                          {w.qid && questionMap[w.qid] ? (
                            <Link to={`/s/${questionMap[w.qid].section}#${encodeURIComponent(w.qid)}`}>
                              <InlineText text={w.question.split('\n\n')[0]} />
                            </Link>
                          ) : (
                            <InlineText text={w.question.split('\n\n')[0]} />
                          )}
                          <span className={`score ${tone(w.avg)}`}>{w.avg}%</span>
                          <span className="muted small">
                            {nameOf(w.section)}
                            {w.count > 1 && ` · ${w.count} tries`}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              </div>
            </>
          )}

          <section className="panel">
            <h2>Activity</h2>
            <ActivityGrid days={stats.activity} tzToday={localToday()} />
          </section>

          {stats.sessions.length > 0 && (
            <section className="panel">
              <h2>Past interviews</h2>
              <ul className="sessions">
                {stats.sessions.map((s) => (
                  <SessionRow key={s.sessionId} s={s} onDeleted={load} />
                ))}
              </ul>
            </section>
          )}

          {shares.length > 0 && (
            <section className="panel">
              <h2>Shared reports</h2>
              <ul className="shares">
                {shares.map((s) => (
                  <li key={s.id}>
                    <a href={`/r/${s.id}`} target="_blank" rel="noreferrer">{s.title}</a>
                    <span className="muted small">{when(s.createdAt)}{s.avg != null && ` · ${s.avg}%`}</span>
                    <button
                      className="link-btn"
                      onClick={async () => {
                        if (!confirm('Delete this shared link? Anyone who has it will no longer be able to open it.')) return
                        await api.del(`/shares/${s.id}`).catch((e) => setError(e.message))
                        load()
                      }}
                    >
                      delete link
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  )
}

function Tile({ label, value, link }) {
  return (
    <div className="tile">
      <div className="tile-value">{value}</div>
      <div className="tile-label">
        {label} {link}
      </div>
    </div>
  )
}

function SessionRow({ s, onDeleted }) {
  const [open, setOpen] = useState(false)
  const [rows, setRows] = useState(null)
  const [error, setError] = useState(null)

  const toggle = async () => {
    setOpen((o) => !o)
    if (!rows) {
      try {
        const { attempts } = await api.get(`/attempts?sessionId=${encodeURIComponent(s.sessionId)}`)
        setRows(attempts.reverse())
      } catch (e) {
        setError(e.message)
      }
    }
  }

  const remove = async () => {
    if (!confirm('Delete this interview from your history? Shared links made from it keep working.')) return
    try {
      await api.del(`/attempts/session/${encodeURIComponent(s.sessionId)}`)
      onDeleted()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <li className={`session ${open ? 'open' : ''}`}>
      <button className="session-head" onClick={toggle} aria-expanded={open}>
        <span>
          <strong>{s.mode === 'voice' ? 'Voice' : 'Typed'} interview</strong>
          <span className="muted small"> · {when(s.startedAt)} · {s.count} question{s.count === 1 ? '' : 's'}</span>
          {s.sections.length > 0 && <span className="muted small"> · {s.sections.map(nameOf).join(', ')}</span>}
        </span>
        <span className={`score ${tone(s.avg)}`}>{s.avg == null ? '–' : `${s.avg}%`}</span>
      </button>
      {open && (
        <div className="session-body">
          {error && <p className="error small">{error}</p>}
          {!rows ? (
            !error && <p className="muted small">Loading…</p>
          ) : (
            <ol className="attempts">
              {rows.map((a) => (
                <li key={a.id}>
                  <div className="attempt-q">
                    <InlineText text={a.question.split('\n\n')[0]} />
                    <span className={`score ${tone((a.score / a.outOf) * 100)}`}>
                      {a.score}/{a.outOf}
                    </span>
                  </div>
                  {a.answer && (
                    <details>
                      <summary className="small">My answer</summary>
                      <p className="small pre">{a.answer}</p>
                    </details>
                  )}
                  {a.feedback && (
                    <details>
                      <summary className="small">Feedback</summary>
                      <div className="small">
                        <Markdown>{a.feedback}</Markdown>
                      </div>
                    </details>
                  )}
                </li>
              ))}
            </ol>
          )}
          <ShareSession sessionId={s.sessionId} saved />
          <button className="link-btn danger" onClick={remove}>
            delete this interview
          </button>
        </div>
      )}
    </li>
  )
}
