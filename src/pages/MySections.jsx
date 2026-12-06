import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../lib/api.js'
import { useAccount } from '../lib/account.jsx'
import NeedAccount from '../components/NeedAccount.jsx'

// Lists the sections you made and creates new ones.
export default function MySections() {
  const { user, mySections, setMySections, custom } = useAccount()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [blurb, setBlurb] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  if (!user) return <NeedAccount what="your own sections" />

  const create = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const { section } = await api.post('/my-sections', { name, blurb })
      setMySections((list) => [...list, section])
      navigate(`/my-sections/${section.id}`)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="page">
      <h1>My sections</h1>
      <p className="lede">
        Make a section for any subject (OS, DBMS, a company's question bank) and fill it with your own notes. Upload a file and turn it into
        questions, or write them yourself. They work like every other section: flashcards, sprint, search, daily review and AI interviews.
      </p>

      <form className="acct-form panel" onSubmit={create}>
        <h2>New section</h2>
        <div className="form-row">
          <label className="field">
            <span>Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} placeholder="e.g. Operating Systems" />
          </label>
          <label className="field">
            <span>Short description <small className="muted">(optional)</small></span>
            <input value={blurb} onChange={(e) => setBlurb(e.target.value)} maxLength={200} placeholder="Processes, scheduling, memory, deadlocks" />
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        <div className="btn-row">
          <button className="btn primary" disabled={busy || !name.trim()}>
            {busy ? 'Creating…' : 'Create section'}
          </button>
        </div>
      </form>

      {mySections.length === 0 ? (
        <p className="muted">No sections yet.</p>
      ) : (
        <section className="panel">
          <h2>Your sections</h2>
          <ul className="my-list">
            {mySections.map((s) => {
              const n = custom.filter((c) => c.section === s.id).length
              return (
                <li key={s.id}>
                  <Link to={`/s/${s.id}`}>
                    <strong>{s.name}</strong>
                  </Link>
                  <span className="muted small">
                    {n} question{n === 1 ? '' : 's'} · {s.materials.length} file{s.materials.length === 1 ? '' : 's'}
                    {s.blurb && ` · ${s.blurb}`}
                  </span>
                  <span className="row-actions">
                    <Link to={`/my-sections/${s.id}`}>manage &amp; upload</Link>
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
