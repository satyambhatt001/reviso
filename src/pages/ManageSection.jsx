import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../lib/api.js'
import { useAccount } from '../lib/account.jsx'
import { askAI, useAIStatus } from '../lib/ai.js'
import { parseQuestions } from '../lib/parser.js'
import { extractPdfText, parseJsonList } from '../lib/resume.js'
import Markdown from '../components/Markdown.jsx'
import InlineText from '../components/InlineText.jsx'
import NeedAccount from '../components/NeedAccount.jsx'

const MAX_TEXT = 300_000
const AI_CHUNK = 24_000 // the AI reads up to this many characters at a time
const kb = (n) => (n < 1000 ? `${n} chars` : `${Math.round(n / 1000)}k chars`)

// One of your own sections: rename it, upload notes, turn notes into questions.
export default function ManageSection() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, mySections, setMySections, custom } = useAccount()
  const sec = mySections.find((s) => s.id === id)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState(null)
  const [working, setWorking] = useState(null) // { material, text } being turned into questions
  const [viewing, setViewing] = useState(null) // { id, text }

  if (!user) return <NeedAccount what="your sections" />
  if (!sec) {
    return (
      <div className="page narrow">
        <h1>Section not found</h1>
        <p className="lede">
          It may still be loading, or it was deleted. <Link to="/my-sections">Back to my sections</Link>
        </p>
      </div>
    )
  }

  const count = custom.filter((c) => c.section === id).length
  const updateSec = (patch) => setMySections((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)))

  const remove = async () => {
    if (!confirm(`Delete "${sec.name}"? Its ${count} question(s) and ${sec.materials.length} uploaded file(s) are deleted too. This can't be undone.`)) return
    try {
      await api.del(`/my-sections/${id}`)
      setMySections((list) => list.filter((s) => s.id !== id))
      navigate('/my-sections')
    } catch (e) {
      setError(e.message)
    }
  }

  const openMaterial = async (m, then) => {
    setError(null)
    try {
      const { material } = await api.get(`/my-sections/${id}/materials/${m.id}`)
      then(material)
    } catch (e) {
      setError(e.message)
    }
  }

  const deleteMaterial = async (m) => {
    if (!confirm(`Delete the file "${m.name}"? Questions you already made from it stay.`)) return
    try {
      await api.del(`/my-sections/${id}/materials/${m.id}`)
      updateSec({ materials: sec.materials.filter((x) => x.id !== m.id) })
      if (viewing?.id === m.id) setViewing(null)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="page manage-section">
      <p className="crumb">
        <Link to="/my-sections">← My sections</Link>
      </p>
      {editing ? (
        <EditMeta sec={sec} onDone={(s) => { if (s) updateSec(s); setEditing(false) }} />
      ) : (
        <>
          <h1>{sec.name}</h1>
          {sec.blurb && <p className="lede">{sec.blurb}</p>}
          <p className="muted small">
            {count} question{count === 1 ? '' : 's'} · {sec.materials.length} file{sec.materials.length === 1 ? '' : 's'} ·{' '}
            <Link to={`/s/${id}`}>open the section</Link> · <Link to={`/mine?section=${id}`}>add a question by hand</Link> ·{' '}
            <button className="link-btn" onClick={() => setEditing(true)}>rename</button> ·{' '}
            <button className="link-btn danger" onClick={remove}>delete section</button>
          </p>
        </>
      )}
      {error && <p className="error">{error}</p>}

      <Upload
        sectionId={id}
        onUploaded={(material, text) => {
          updateSec({ materials: [...sec.materials, material] })
          setWorking({ material, text })
        }}
      />

      {working && (
        <MakeQuestions
          key={working.material.id}
          sec={sec}
          material={working.material}
          text={working.text}
          onClose={() => setWorking(null)}
        />
      )}

      {sec.materials.length > 0 && (
        <section className="panel">
          <h2>Uploaded notes</h2>
          <ul className="my-list">
            {sec.materials.map((m) => (
              <li key={m.id}>
                <strong>{m.name}</strong>
                <span className="muted small">
                  {kb(m.size || 0)} · {new Date(m.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                </span>
                <span className="row-actions">
                  <button className="link-btn" onClick={() => (viewing?.id === m.id ? setViewing(null) : openMaterial(m, (x) => setViewing({ id: m.id, text: x.text, kind: m.kind })))}>
                    {viewing?.id === m.id ? 'hide' : 'read'}
                  </button>
                  <button className="link-btn" onClick={() => openMaterial(m, (x) => setWorking({ material: m, text: x.text }))}>make questions</button>
                  <button className="link-btn danger" onClick={() => deleteMaterial(m)}>delete</button>
                </span>
                {viewing?.id === m.id && (
                  <div className="material-view">
                    {viewing.kind === 'md' ? <Markdown>{viewing.text}</Markdown> : <p className="pre small">{viewing.text}</p>}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function EditMeta({ sec, onDone }) {
  const [name, setName] = useState(sec.name)
  const [blurb, setBlurb] = useState(sec.blurb || '')
  const [error, setError] = useState(null)
  const save = async (e) => {
    e.preventDefault()
    try {
      const { section } = await api.put(`/my-sections/${sec.id}`, { name, blurb })
      onDone({ name: section.name, blurb: section.blurb })
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <form className="acct-form" onSubmit={save}>
      <div className="form-row">
        <label className="field">
          <span>Name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} autoFocus />
        </label>
        <label className="field">
          <span>Short description</span>
          <input value={blurb} onChange={(e) => setBlurb(e.target.value)} maxLength={200} />
        </label>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="btn-row">
        <button className="btn primary">Save</button>
        <button type="button" className="link-btn" onClick={() => onDone(null)}>cancel</button>
      </div>
    </form>
  )
}

// Upload a .md / .txt / .pdf file, or paste text. The text is saved with the section.
function Upload({ sectionId, onUploaded }) {
  const [mode, setMode] = useState('file')
  const [paste, setPaste] = useState('')
  const [pasteName, setPasteName] = useState('')
  const [busy, setBusy] = useState(null)
  const [error, setError] = useState(null)
  const fileRef = useRef(null)

  const save = async (name, kind, text) => {
    text = text.replace(/\r\n/g, '\n').trim()
    if (!text) throw new Error("Couldn't find any text in that file. If it's a scanned PDF, paste the text instead.")
    if (text.length > MAX_TEXT) throw new Error(`That's ${kb(text.length)}; the limit is ${kb(MAX_TEXT)} per file. Split it into smaller files.`)
    const { material } = await api.post(`/my-sections/${sectionId}/materials`, { name, kind, text })
    onUploaded(material, text)
  }

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setError(null)
    const ext = file.name.split('.').pop().toLowerCase()
    try {
      if (ext === 'pdf') {
        setBusy('Reading the PDF…')
        await save(file.name, 'pdf', await extractPdfText(file))
      } else if (['md', 'markdown', 'txt', 'text'].includes(ext)) {
        setBusy('Uploading…')
        await save(file.name, ext.startsWith('m') ? 'md' : 'txt', await file.text())
      } else {
        throw new Error('Upload a .pdf, .md or .txt file. For Word or Google Docs, copy the text and use "Paste text".')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(null)
    }
  }

  const onPaste = async (e) => {
    e.preventDefault()
    setError(null)
    setBusy('Saving…')
    try {
      await save(pasteName.trim() || 'Pasted notes', 'paste', paste)
      setPaste('')
      setPasteName('')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(null)
    }
  }

  return (
    <section className="panel">
      <h2>Upload notes or study material</h2>
      <div className="tabs" role="tablist">
        <button className={mode === 'file' ? 'on' : ''} onClick={() => setMode('file')}>Upload a file</button>
        <button className={mode === 'paste' ? 'on' : ''} onClick={() => setMode('paste')}>Paste text</button>
      </div>
      {mode === 'file' ? (
        <div className="upload-drop">
          <input ref={fileRef} type="file" accept=".pdf,.md,.markdown,.txt,text/plain,text/markdown,application/pdf" onChange={onFile} hidden />
          <button className="btn" onClick={() => fileRef.current?.click()} disabled={Boolean(busy)}>
            {busy || 'Choose a file'}
          </button>
          <span className="muted small">PDF, Markdown or text, up to {kb(MAX_TEXT)}. Saved to your account.</span>
        </div>
      ) : (
        <form className="acct-form" onSubmit={onPaste}>
          <label className="field">
            <span>Title</span>
            <input value={pasteName} onChange={(e) => setPasteName(e.target.value)} maxLength={120} placeholder="e.g. Deadlocks lecture notes" />
          </label>
          <label className="field">
            <span>Notes</span>
            <textarea rows={8} value={paste} onChange={(e) => setPaste(e.target.value)} />
          </label>
          <div className="btn-row">
            <button className="btn primary" disabled={Boolean(busy) || !paste.trim()}>{busy || 'Save notes'}</button>
          </div>
        </form>
      )}
      {error && <p className="error">{error}</p>}
    </section>
  )
}

// Turn one uploaded file into questions: from "## " headings if the notes already have them, or with the AI.
function MakeQuestions({ sec, material, text, onClose }) {
  const { custom, setCustom } = useAccount()
  const [ai] = useAIStatus()
  const [count, setCount] = useState(10)
  const [part, setPart] = useState(0)
  const [items, setItems] = useState(null) // preview
  const [picked, setPicked] = useState(new Set())
  const [busy, setBusy] = useState(null)
  const [error, setError] = useState(null)
  const [done, setDone] = useState(null)

  // notes written the Reviso way: "## Question" then the answer
  const fromHeadings = useMemo(
    () =>
      parseQuestions(text, sec.id)
        .filter((q) => q.question.length >= 3)
        .map((q) => ({
          question: q.question.slice(0, 500),
          answer: (q.prompt ? `${q.prompt}\n\n${q.answer}` : q.answer).slice(0, 20000),
          group: (q.group || '').slice(0, 80),
          difficulty: ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : null,
          tags: q.tags.slice(0, 10).map((t) => t.slice(0, 30)),
          frequency: q.frequency || 'medium',
        })),
    [text, sec.id],
  )
  const parts = Math.max(1, Math.ceil(text.length / AI_CHUNK))

  const preview = (list) => {
    setItems(list)
    setPicked(new Set(list.map((_, i) => i)))
    setDone(null)
  }

  const generate = async () => {
    setBusy('The AI is reading your notes…')
    setError(null)
    try {
      const existing = custom.filter((c) => c.section === sec.id).map((c) => c.question)
      const reply = await askAI({
        mode: 'notes_questions',
        context: { notes: text.slice(part * AI_CHUNK, (part + 1) * AI_CHUNK), count, section: sec.name, avoid: existing },
        messages: [{ role: 'user', content: 'Make the questions from my notes.' }],
      })
      const list = parseJsonList(reply)
        .filter((x) => x && typeof x.question === 'string' && x.question.trim().length >= 3)
        .map((x) => ({
          question: x.question.trim().slice(0, 500),
          answer: String(Array.isArray(x.answer) ? x.answer.join('\n') : x.answer || '').slice(0, 20000),
          group: material.name.replace(/\.[a-z]+$/i, '').slice(0, 80),
          difficulty: ['easy', 'medium', 'hard'].includes(x.difficulty) ? x.difficulty : null,
          tags: [],
          frequency: x.frequency === 'high' ? 'high' : 'medium',
        }))
      if (!list.length) throw new Error("The AI didn't come up with any questions. Try again, or try another part of the file.")
      preview(list)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(null)
    }
  }

  const importPicked = async () => {
    const chosen = items.filter((_, i) => picked.has(i))
    if (!chosen.length) return
    setBusy('Saving…')
    setError(null)
    try {
      const { questions } = await api.post('/questions/bulk', { section: sec.id, items: chosen })
      setCustom((cs) => [...cs, ...questions])
      setDone(questions.length)
      setItems(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(null)
    }
  }

  const toggle = (i) =>
    setPicked((p) => {
      const n = new Set(p)
      n.has(i) ? n.delete(i) : n.add(i)
      return n
    })

  return (
    <section className="panel make-questions">
      <div className="panel-head">
        <h2>Make questions from “{material.name}”</h2>
        <button className="link-btn" onClick={onClose}>close</button>
      </div>

      {done != null && (
        <p className="ok">
          Added {done} question{done === 1 ? '' : 's'}. <Link to={`/s/${sec.id}`}>Open the section</Link> or make more below.
        </p>
      )}

      {!items && (
        <div className="make-options">
          {fromHeadings.length > 0 && (
            <div className="make-option">
              <h3>Use the questions already in the file</h3>
              <p className="muted small">
                Found {fromHeadings.length} question{fromHeadings.length === 1 ? '' : 's'} written as <code>## </code> headings, each followed by its answer.
              </p>
              <button className="btn" onClick={() => preview(fromHeadings)} disabled={Boolean(busy)}>Preview them</button>
            </div>
          )}
          <div className="make-option">
            <h3>Let the AI write questions</h3>
            {ai && !ai.enabled ? (
              <p className="muted small">The AI isn't set up on this server, so this option is off. Add questions by hand, or use ## headings in your notes.</p>
            ) : (
              <>
                <p className="muted small">It reads your notes and writes the questions an interviewer would ask, with answers taken only from the notes.</p>
                <div className="inline-controls">
                  <label>
                    How many{' '}
                    <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
                      {[5, 10, 15, 20, 25].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </label>
                  {parts > 1 && (
                    <label>
                      Part{' '}
                      <select value={part} onChange={(e) => setPart(Number(e.target.value))}>
                        {Array.from({ length: parts }, (_, i) => <option key={i} value={i}>{i + 1} of {parts}</option>)}
                      </select>
                    </label>
                  )}
                  <button className="btn primary" onClick={generate} disabled={Boolean(busy)}>{busy || 'Generate'}</button>
                </div>
                {parts > 1 && <p className="muted small">The file is long, so the AI reads it one part at a time. Generate from each part you want covered.</p>}
              </>
            )}
          </div>
        </div>
      )}

      {items && (
        <>
          <p className="muted small">Untick anything you don't want, then add the rest to {sec.name}.</p>
          <ol className="preview-list">
            {items.map((it, i) => (
              <li key={i} className={picked.has(i) ? '' : 'off'}>
                <label className="check">
                  <input type="checkbox" checked={picked.has(i)} onChange={() => toggle(i)} />
                  <span>
                    <InlineText text={it.question} />
                    {it.frequency === 'high' && <span className="must"> must know</span>}
                  </span>
                </label>
                {it.answer && (
                  <details>
                    <summary className="small">answer</summary>
                    <Markdown>{it.answer}</Markdown>
                  </details>
                )}
              </li>
            ))}
          </ol>
          <div className="btn-row">
            <button className="btn primary" onClick={importPicked} disabled={Boolean(busy) || picked.size === 0}>
              {busy || `Add ${picked.size} question${picked.size === 1 ? '' : 's'}`}
            </button>
            <button className="link-btn" onClick={() => setItems(null)}>back</button>
          </div>
        </>
      )}
      {error && <p className="error">{error}</p>}
    </section>
  )
}
