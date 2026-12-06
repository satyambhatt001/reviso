import { useEffect, useState, useCallback } from 'react'
import Markdown from './Markdown.jsx'
import InlineText from './InlineText.jsx'
import { useStore } from '../lib/store.jsx'
import { sectionMap } from '../lib/data.js'
import { useAIDrawer } from './AIDrawer.jsx'
import { Hints } from './QuestionItem.jsx'

// Keys: space flips, left = again, right = got it, s = star, backspace = previous card.
export default function Flashcards({ deck, onExit, onRestart, title }) {
  const { get, markStatus, toggleStar } = useStore()
  const { openAI } = useAIDrawer()
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [tally, setTally] = useState({ known: 0, revise: 0 })
  const [missed, setMissed] = useState([])
  const [hintsShown, setHintsShown] = useState(0)

  const done = i >= deck.length
  const q = deck[i]

  const answer = useCallback(
    (s) => {
      if (!q) return
      markStatus(q.id, s)
      setTally((t) => ({ ...t, [s]: t[s] + 1 }))
      if (s === 'revise') setMissed((m) => [...m, q])
      setHintsShown(0)
      setFlipped(false)
      setI((x) => x + 1)
    },
    [q, markStatus],
  )

  useEffect(() => {
    const onKey = (e) => {
      if (/input|textarea|select/i.test(document.activeElement?.tagName)) return
      if (e.metaKey || e.ctrlKey || e.altKey || done) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (e.key === 'ArrowRight') answer('known')
      else if (e.key === 'ArrowLeft') answer('revise')
      else if (e.key.toLowerCase() === 's' && q) toggleStar(q.id)
      else if (e.key === 'Backspace' && i > 0) {
        e.preventDefault()
        setFlipped(false)
        setI((x) => x - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answer, done, q, i, toggleStar])

  if (!deck.length) {
    return (
      <div className="empty">
        <p>No questions match that.</p>
        {onExit && <button className="btn" onClick={onExit}>Back</button>}
      </div>
    )
  }

  if (done) {
    return (
      <div className="fc-done">
        <h2>Done.</h2>
        <p>
          {tally.known} got it, {tally.revise} to go again{deck.length !== tally.known + tally.revise ? ` (of ${deck.length})` : ''}.
          {tally.revise === 0 && tally.known > 0 && ' Clean run.'}
        </p>
        <div className="btn-row">
          {missed.length > 0 && onRestart && (
            <button className="btn primary" onClick={() => onRestart(missed)}>
              Go again with the {missed.length} I missed
            </button>
          )}
          {onRestart && <button className="btn" onClick={() => onRestart(deck)}>Restart deck</button>}
          {onExit && <button className="link-btn" onClick={onExit}>back to list</button>}
        </div>
      </div>
    )
  }

  const p = get(q.id)
  const sec = sectionMap[q.section]

  return (
    <div className="fc">
      <div className="fc-meta">
        <span>{title}</span>
        <span>
          {i + 1} of {deck.length}
        </span>
      </div>
      <div className="fc-bar">
        <i style={{ width: `${(i / deck.length) * 100}%` }} />
      </div>

      <div className={`index-card ${flipped ? 'flipped' : ''}`} onClick={() => !flipped && setFlipped(true)}>
        <div className="index-card-top">
          <span>
            {sec.name}
            {q.difficulty && ` · ${q.difficulty}`}
          </span>
          <button
            className={`star-btn ${p.star ? 'on' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              toggleStar(q.id)
            }}
            title="Star (s)"
          >
            {p.star ? '★' : '☆'}
          </button>
        </div>
        <h2 className="fc-q">
          <InlineText text={q.question} />
        </h2>
        {!flipped ? (
          <>
            {q.prompt && (
              <div className="q-prompt fc-prompt">
                <Markdown>{q.prompt}</Markdown>
              </div>
            )}
            {q.hints.length > 0 && (
              <Hints hints={q.hints} shown={hintsShown} onMore={() => setHintsShown((n) => n + 1)} revealed={false} onReveal={() => setFlipped(true)} hideReveal />
            )}
            <p className="fc-hint">Answer it in your head first, then click or press space.</p>
          </>
        ) : (
          <div className="fc-answer">
            {q.prompt && (
              <details className="fc-prompt-again">
                <summary>Puzzle statement</summary>
                <Markdown>{q.prompt}</Markdown>
              </details>
            )}
            <Markdown>{q.answer}</Markdown>
            <button
              className="link-btn"
              onClick={(e) => {
                e.stopPropagation()
                openAI(q)
              }}
            >
              Still fuzzy? Ask the AI about this one
            </button>
          </div>
        )}
      </div>

      <div className="fc-controls">
        {!flipped ? (
          <button className="btn primary" onClick={() => setFlipped(true)}>
            Show answer
          </button>
        ) : (
          <>
            <button className="btn" onClick={() => answer('revise')}>
              Again <kbd>←</kbd>
            </button>
            <button className="btn primary" onClick={() => answer('known')}>
              Got it <kbd>→</kbd>
            </button>
          </>
        )}
      </div>
      <p className="hint">space to flip · ← again · → got it · s to star · backspace for the previous card</p>
    </div>
  )
}
