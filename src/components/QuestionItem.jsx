import { forwardRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Markdown from './Markdown.jsx'
import InlineText from './InlineText.jsx'
import { useStore } from '../lib/store.jsx'
import { sectionMap } from '../lib/data.js'
import { useAIDrawer } from './AIDrawer.jsx'

const QuestionItem = forwardRef(function QuestionItem({ q, n, open, onToggle, showSection, highlight, onRemove }, ref) {
  const { get, setStatus, toggleStar } = useStore()
  const { openAI } = useAIDrawer()
  const p = get(q.id)
  // puzzles (anything with hints or a separate statement) keep the answer hidden until asked
  const hidden = q.hints.length > 0 || Boolean(q.prompt)
  const [hintsShown, setHintsShown] = useState(0)
  const [revealed, setRevealed] = useState(!hidden)

  const meta = [
    showSection && sectionMap[q.section].name,
    q.difficulty,
    q.tags.length ? q.tags.join(', ') : null,
    q.asked.length ? `asked at ${q.asked.join(', ')}` : null,
    q.frequency === 'low' ? 'rarely asked' : null,
  ].filter(Boolean)

  return (
    <li ref={ref} id={q.id} className={`q ${open ? 'open' : ''} ${highlight ? 'flash' : ''}`}>
      <button className="q-head" onClick={onToggle} aria-expanded={open}>
        <span className="q-num">{n}.</span>
        <span className="q-text">
          <InlineText text={q.question} />
          {q.important && <span className="must"> must know</span>}
          {q.custom && <span className="mine"> mine</span>}
          {meta.length > 0 && <span className="q-meta">{meta.join(' · ')}</span>}
        </span>
        <span className="q-status">
          {p.star && <span className="star-mark" title="Starred">★</span>}
          {p.s === 'known' && <span className="st known">known</span>}
          {p.s === 'revise' && <span className="st revise">revisit</span>}
        </span>
      </button>

      {open && (
        <div className="q-body">
          {q.prompt && (
            <div className="q-prompt">
              <Markdown>{q.prompt}</Markdown>
            </div>
          )}
          {hidden && (
            <Hints hints={q.hints} shown={hintsShown} onMore={() => setHintsShown((n) => n + 1)} revealed={revealed} onReveal={() => setRevealed(true)} />
          )}
          {revealed && <Markdown>{q.answer}</Markdown>}
          <div className="q-actions">
            <button className={`act known ${p.s === 'known' ? 'on' : ''}`} onClick={() => setStatus(q.id, 'known')}>
              {p.s === 'known' ? '✓ Known' : 'I know this'}
            </button>
            <button className={`act revise ${p.s === 'revise' ? 'on' : ''}`} onClick={() => setStatus(q.id, 'revise')}>
              {p.s === 'revise' ? 'Marked to revisit' : 'Revisit later'}
            </button>
            <button className={`act ${p.star ? 'on' : ''}`} onClick={() => toggleStar(q.id)}>
              {p.star ? '★ Starred' : '☆ Star'}
            </button>
            <button className="act" onClick={() => openAI(q)}>
              Ask AI
            </button>
            {q.custom && (
              <Link className="act" to={`/mine?edit=${q.dbId}`}>
                Edit
              </Link>
            )}
            {onRemove && (
              <button className="act" onClick={() => onRemove(q.id)}>
                Remove
              </button>
            )}
            {showSection && (
              <Link className="act right" to={`/s/${q.section}#${q.id}`}>
                Open in {sectionMap[q.section].name} →
              </Link>
            )}
          </div>
        </div>
      )}
    </li>
  )
})

export default QuestionItem

// Hints revealed one at a time, then the answer.
export function Hints({ hints, shown, onMore, revealed, onReveal, hideReveal }) {
  return (
    <div className="hint-box">
      {hints.slice(0, shown).map((h, i) => (
        <p key={i}>
          <strong>Hint {hints.length > 1 ? i + 1 : ''}:</strong> {h}
        </p>
      ))}
      {!revealed && (
        <div className="hint-actions">
          {shown < hints.length && (
            <button className="link-btn" onClick={(e) => { e.stopPropagation(); onMore() }}>
              {shown === 0 ? 'Show a hint' : `Another hint (${shown + 1} of ${hints.length})`}
            </button>
          )}
          {!hideReveal && (
            <button className="btn sm" onClick={(e) => { e.stopPropagation(); onReveal() }}>
              Show answer
            </button>
          )}
        </div>
      )}
    </div>
  )
}
