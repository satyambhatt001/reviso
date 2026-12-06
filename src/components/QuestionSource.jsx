import { sections } from '../lib/data.js'
import ResumeBox from './ResumeBox.jsx'

// The two places interview questions can come from: the resume, or the app's sections.
export default function QuestionSource({ source, setSource, r, picked, setPicked }) {
  const toggle = (id) =>
    setPicked((p) => {
      const n = new Set(p)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })

  return (
    <fieldset>
      <legend>Ask me questions from</legend>
      <div className="source-options">
        <label className={`source-option ${source === 'resume' ? 'on' : ''}`}>
          <input type="radio" name="qsource" checked={source === 'resume'} onChange={() => setSource('resume')} />
          <span>
            <strong>My resume</strong>
            <span className="muted small">Projects, internship, skills, and why I made the choices I did.</span>
          </span>
        </label>
        <label className={`source-option ${source === 'sections' ? 'on' : ''}`}>
          <input type="radio" name="qsource" checked={source === 'sections'} onChange={() => setSource('sections')} />
          <span>
            <strong>App sections</strong>
            <span className="muted small">{sections.map((s) => s.name).join(', ')}.</span>
          </span>
        </label>
      </div>

      {source === 'resume' && (
        <div className="source-detail">
          <ResumeBox r={r} compact />
        </div>
      )}

      {source === 'sections' && (
        <div className="source-detail">
          <p className="small muted legend-links">
            <button type="button" className="link-btn" onClick={() => setPicked(new Set(sections.map((s) => s.id)))}>
              select all
            </button>
            {' / '}
            <button type="button" className="link-btn" onClick={() => setPicked(new Set())}>
              none
            </button>
          </p>
          <div className="check-grid">
            {sections.map((s) => (
              <label key={s.id} className="check">
                <input type="checkbox" checked={picked.has(s.id)} onChange={() => toggle(s.id)} />
                {s.name} <span className="muted">({s.questions.length})</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </fieldset>
  )
}
