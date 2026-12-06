import { useAccount } from '../lib/account.jsx'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { sections, allQuestions } from '../lib/data.js'
import { useStore, statsFor } from '../lib/store.jsx'

function daysUntil(date) {
  if (!date) return null
  const d = new Date(date + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((d - today) / 86400000)
}

function Countdown() {
  const { state, setInterview } = useStore()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(state.interview)
  const { company, date } = state.interview
  const days = daysUntil(date)

  if (editing) {
    return (
      <form
        className="countdown-form"
        onSubmit={(e) => {
          e.preventDefault()
          setInterview(form)
          setEditing(false)
        }}
      >
        <label>
          Company
          <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="optional" />
        </label>
        <label>
          Date
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        </label>
        <button className="btn sm">Save</button>
        <button type="button" className="link-btn" onClick={() => setEditing(false)}>
          cancel
        </button>
      </form>
    )
  }

  const edit = (label) => (
    <button className="link-btn" onClick={() => { setForm(state.interview); setEditing(true) }}>
      {label}
    </button>
  )
  const who = company ? <strong>{company}</strong> : 'The next interview'

  let line
  if (days === null) line = <>No interview date set yet. {edit('Add one')}</>
  else if (days < 0) line = <>{who} was {-days} day{days === -1 ? '' : 's'} ago. Hope it went well. {edit('Set the next one')}</>
  else if (days === 0) line = <>{who} is <mark>today</mark>. You know more than you think. {edit('edit')}</>
  else line = <>{who} is in <mark>{days} day{days === 1 ? '' : 's'}</mark>. {edit('edit')}</>

  return <p className="countdown">{line}</p>
}

export default function Home() {
  const { user } = useAccount()
  const { state } = useStore()
  const navigate = useNavigate()
  const g = statsFor(allQuestions, state.progress)

  return (
    <div className="page">
      <section className="intro">
        <h1>Interview notes, all in one place.</h1>
        <p className="lede">
          Revise for technical interviews without ten tabs open: DSA, C, C++, Java, SQL, ML and more, with the
          most-asked questions first. Mark what you know, practise with flashcards and an AI interviewer, and add your own notes.
        </p>
        <Countdown />
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Sections</h2>
          <span className="muted small">
            {g.known} of {g.total} known · {g.revise} to revisit
            {user && (
              <>
                {' · '}
                <Link to="/my-sections">+ new section</Link>
              </>
            )}
          </span>
        </div>
        <table className="sections-table">
          <thead>
            <tr>
              <th>Section</th>
              <th className="num">Questions</th>
              <th className="num">Known</th>
              <th className="num hide-sm">Revisit</th>
              <th className="hide-sm" aria-label="Progress" />
            </tr>
          </thead>
          <tbody>
            {sections.map((s) => {
              const st = statsFor(s.questions, state.progress)
              return (
                <tr key={s.id} onClick={() => navigate(`/s/${s.id}`)}>
                  <td>
                    <Link to={`/s/${s.id}`}>{s.full}</Link>
                    {s.mine && <span className="mine"> mine</span>}
                    {s.blurb && <div className="muted small row-blurb">{s.blurb}</div>}
                  </td>
                  <td className="num">{st.total}</td>
                  <td className="num">{st.known || '–'}</td>
                  <td className="num hide-sm">{st.revise || '–'}</td>
                  <td className="hide-sm">
                    <span className="minibar" title={`${st.pct}% known`}>
                      <i style={{ width: `${st.pct}%` }} />
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      <section className="block">
        <h2>Short on time?</h2>
        <ul className="quick-links">
          <li>
            <Link to="/sprint">Shuffle 20 random cards</Link> from everything.
          </li>
          {g.revise > 0 && (
            <li>
              <Link to="/sprint?focus=revise">Go through the {g.revise} you marked to revisit</Link>.
            </li>
          )}
          <li>
            <Link to="/ai?tab=voice">Do a voice interview</Link>. The AI asks out loud, you answer out loud, and it scores you out of 5 with written feedback.
          </li>
          <li>
            <Link to="/resume">Practise questions about your resume</Link>, since that's where most interviews start.
          </li>
          <li>
            Press <kbd>/</kbd> anywhere to search every question and answer.
          </li>
        </ul>
      </section>
    </div>
  )
}
