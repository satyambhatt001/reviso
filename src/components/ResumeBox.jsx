import { useRef, useState } from 'react'
import { extractPdfText } from '../lib/resume.js'

// Upload / paste / view the resume text.
export default function ResumeBox({ r, compact }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)
  const fileRef = useRef(null)

  const save = (text, fileName) => {
    r.setResume({ text: text.trim(), fileName, updatedAt: Date.now() })
    setErr(null)
    setEditing(false)
  }

  const onFile = async (file) => {
    if (!file) return
    setErr(null)
    setBusy(true)
    try {
      let text
      if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) text = await extractPdfText(file)
      else if (/\.(txt|md)$/i.test(file.name) || file.type.startsWith('text/')) text = await file.text()
      else throw new Error('Use a PDF or a .txt file. For Word files, export to PDF first.')
      if (text.trim().length < 100) {
        throw new Error("Couldn't read much text from that file. If it's a scanned image, paste the text instead.")
      }
      save(text, file.name)
    } catch (e) {
      setErr(e.message || 'Could not read that file.')
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const picker = (
    <input ref={fileRef} type="file" accept=".pdf,.txt,.md,application/pdf,text/plain" hidden onChange={(e) => onFile(e.target.files?.[0])} />
  )

  if (!r.resume || editing) {
    return (
      <div className="resume-box">
        {picker}
        {!editing && (
          <>
            <div className="row-gap">
              <button className="btn primary" onClick={() => fileRef.current?.click()} disabled={busy}>
                {busy ? 'Reading…' : 'Upload resume (PDF)'}
              </button>
              <span className="muted small">or paste the text below</span>
            </div>
          </>
        )}
        <textarea
          className="resume-text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Paste your resume text here…"
          rows={editing ? 16 : compact ? 4 : 6}
        />
        <div className="row-gap">
          <button className="btn" disabled={draft.trim().length < 50} onClick={() => save(draft, r.resume?.fileName || 'pasted text')}>
            Save text
          </button>
          {editing && (
            <button className="link-btn" onClick={() => setEditing(false)}>
              cancel
            </button>
          )}
        </div>
        {err && <p className="chat-error">{err}</p>}
        <p className="muted small">
          It's stored in this browser only. The text goes to the AI only when you use one of the tools below.
        </p>
      </div>
    )
  }

  const words = r.resume.text.split(/\s+/).length
  const when = new Date(r.resume.updatedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })

  return (
    <div className="resume-box saved">
      {picker}
      <p className="resume-meta">
        <strong>{r.resume.fileName}</strong>{' '}
        <span className="muted">
          · {words} words · saved {when}
        </span>
      </p>
      <div className="row-gap small">
        <button className="link-btn" onClick={() => { setDraft(r.resume.text); setEditing(true) }}>
          view / edit text
        </button>
        <button className="link-btn" onClick={() => fileRef.current?.click()} disabled={busy}>
          {busy ? 'reading…' : 'upload a new version'}
        </button>
        <button
          className="link-btn"
          onClick={() => {
            if (confirm('Remove the saved resume from this browser? Saved questions stay.')) r.setResume(null)
          }}
        >
          remove
        </button>
      </div>
      {err && <p className="chat-error">{err}</p>}
    </div>
  )
}
