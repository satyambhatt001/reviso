import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api.js'
import { useAccount, toQuestion } from '../lib/account.jsx'
import { sections, sectionMap } from '../lib/data.js'
import Markdown from '../components/Markdown.jsx'
import InlineText from '../components/InlineText.jsx'
import NeedAccount from '../components/NeedAccount.jsx'

const empty = { section: '', group: '', question: '', answer: '', difficulty: '', tags: '', frequency: 'medium' }

export default function MyQuestions() {
  const { user, custom, setCustom } = useAccount()
  const [params, setParams] = useSearchParams()
  const [form, setForm] = useState(() => ({ ...empty, section: params.get('section') || 'dsa' }))
  const [editing, setEditing] = useState(null)
  const [preview, setPreview] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [note, setNote] = useState(null)

  // ?edit=<id> opens that question in the form (the "edit" link on a question uses it)
  useEffect(() => {
    const id = params.get('edit')
    if (!id) return
    const c = custom.find((x) => x.id === id)
    if (c) startEdit(c)
  }, [params, custom])

  const groupsFor = useMemo(() => {
    const sec = sectionMap[form.section]
    const g = new Set(sec?.questions.map((q) => q.group).filter(Boolean) || [])
    custom.filter((c) => c.section === form.section && c.group).forEach((c) => g.add(c.group))
    return [...g]
  }, [form.section, custom])

  if (!user) return <NeedAccount what="your own questions" />

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function startEdit(c) {
    setEditing(c.id)
    setForm({
      section: c.section,
      group: c.group || '',
      question: c.question,
      answer: c.answer || '',
      difficulty: c.difficulty || '',
      tags: (c.tags || []).join(', '),
      frequency: c.frequency || 'medium',
    })
    setNote(null)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const reset = () => {
    setEditing(null)
    setForm((f) => ({ ...empty, section: f.section }))
    setPreview(false)
    if (params.get('edit')) setParams({}, { replace: true })
  }

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const body = {
      section: form.section,
      group: form.group.trim(),
      question: form.question.trim(),
      answer: form.answer,
      difficulty: form.difficulty || null,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      frequency: form.frequency,
    }
    try {
      if (editing) {
        const { question } = await api.put(`/questions/${editing}`, body)
        setCustom((cs) => cs.map((c) => (c.id === editing ? question : c)))
        setNote('Saved.')
      } else {
        const { question } = await api.post('/questions', body)
        setCustom((cs) => [...cs, question])
        setNote(
          <>
            Added to <Link to={`/s/${question.section}#custom--${question.id}`}>{sectionMap[question.section]?.name}</Link>.
          </>,
        )
      }
      reset()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (c) => {
    if (!confirm(`Delete "${c.question}"? This can't be undone.`)) return
    try {
      await api.del(`/questions/${c.id}`)
      setCustom((cs) => cs.filter((x) => x.id !== c.id))
      if (editing === c.id) reset()
    } catch (err) {
      setError(err.message)
    }
  }

  const bySection = sections
    .map((s) => ({ s, list: custom.filter((c) => c.section === s.id) }))
    .filter((x) => x.list.length)

  return (
    <div className="page my-questions">
      <h1>My questions</h1>
      <p className="lede">
        Questions you were asked or want to remember. They show up inside their section with a "mine" label, and can be scheduled for review like any other.
      </p>

      <form className="acct-form panel" onSubmit={submit}>
        <h2>{editing ? 'Edit question' : 'Add a question'}</h2>
        <div className="form-row">
          <label className="field">
            <span>Section</span>
            <select value={form.section} onChange={set('section')} required>
              {sections.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Subsection <small className="muted">(optional)</small></span>
            <input value={form.group} onChange={set('group')} list="group-options" maxLength={80} placeholder="My questions" />
            <datalist id="group-options">
              {groupsFor.map((g) => <option key={g} value={g} />)}
            </datalist>
          </label>
        </div>
        <label className="field">
          <span>Question</span>
          <input value={form.question} onChange={set('question')} required minLength={3} maxLength={500} placeholder="e.g. How does a HashMap handle collisions?" />
        </label>
        <label className="field">
          <span className="field-head">
            Answer <small className="muted">(Markdown: **bold**, `code`, lists, ```code blocks```)</small>
            <button type="button" className="link-btn" onClick={() => setPreview((p) => !p)}>{preview ? 'edit' : 'preview'}</button>
          </span>
          {preview ? (
            <div className="md-preview"><Markdown>{form.answer || '_Nothing yet._'}</Markdown></div>
          ) : (
            <textarea value={form.answer} onChange={set('answer')} rows={8} maxLength={20000} />
          )}
        </label>
        <div className="form-row">
          <label className="field">
            <span>Difficulty</span>
            <select value={form.difficulty} onChange={set('difficulty')}>
              <option value="">Not set</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>
          <label className="field">
            <span>How often it's asked</span>
            <select value={form.frequency} onChange={set('frequency')}>
              <option value="high">Often (must know)</option>
              <option value="medium">Sometimes</option>
              <option value="low">Rarely</option>
            </select>
          </label>
          <label className="field">
            <span>Tags <small className="muted">(comma separated)</small></span>
            <input value={form.tags} onChange={set('tags')} placeholder="hashing, collections" />
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        {note && <p className="ok small">{note}</p>}
        <div className="btn-row">
          <button className="btn primary" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add question'}</button>
          {editing && <button type="button" className="link-btn" onClick={reset}>cancel</button>}
        </div>
      </form>

      {bySection.length === 0 ? (
        <p className="muted">You haven't added any questions yet.</p>
      ) : (
        bySection.map(({ s, list }) => (
          <section key={s.id} className="panel">
            <h2>
              <Link to={`/s/${s.id}`}>{s.name}</Link> <span className="muted small">{list.length}</span>
            </h2>
            <ul className="my-list">
              {list.map((c) => (
                <li key={c.id}>
                  <Link to={`/s/${s.id}#${encodeURIComponent(toQuestion(c).id)}`}>
                    <InlineText text={c.question} />
                  </Link>
                  <span className="muted small">
                    {[c.group, c.difficulty, c.frequency === 'high' ? 'must know' : null].filter(Boolean).join(' · ')}
                  </span>
                  <span className="row-actions">
                    <button className="link-btn" onClick={() => startEdit(c)}>edit</button>
                    <button className="link-btn danger" onClick={() => remove(c)}>delete</button>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  )
}
