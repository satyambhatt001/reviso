import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Markdown from './Markdown.jsx'
import InlineText from './InlineText.jsx'
import AISetup from './AISetup.jsx'
import { useStore } from '../lib/store.jsx'
import { useAIStatus, getAccessCode } from '../lib/ai.js'
import { makeQuiz, canBugQuiz } from '../lib/quiz.js'

const LETTERS = ['A', 'B', 'C', 'D']

// Quiz mode for a section. `pool` is whatever the section's filters currently show.
export default function Quiz({ pool, sectionId, sectionName, onExit }) {
  const [status, refresh] = useAIStatus()
  const hasCode = canBugQuiz(pool)
  const [kind, setKind] = useState('concept')
  const [count, setCount] = useState(10)
  const [phase, setPhase] = useState('setup') // setup | loading | play | done
  const [error, setError] = useState(null)
  const [needsCode, setNeedsCode] = useState(false)
  const [items, setItems] = useState([])
  const [i, setI] = useState(0)
  const [picks, setPicks] = useState([]) // chosen option index per question
  const [showFull, setShowFull] = useState(false)
  const { markStatus } = useStore()

  const counts = kind === 'bug' ? [3, 5] : [5, 10, 15]
  useEffect(() => {
    if (!counts.includes(count)) setCount(counts[counts.length - 1])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind])

  const start = async (from = pool, how = kind, n = count) => {
    setPhase('loading')
    setError(null)
    try {
      const quiz = await makeQuiz({ kind: how, pool: from, count: n, section: sectionName })
      setItems(quiz)
      setPicks([])
      setI(0)
      setShowFull(false)
      setPhase('play')
    } catch (e) {
      if (e.needsCode) setNeedsCode(true)
      setError(e.message)
      setPhase('setup')
    }
  }

  const item = items[i]
  const picked = picks[i]
  const answered = picked !== undefined

  const choose = useCallback(
    (k) => {
      if (!item || answered) return
      setPicks((p) => {
        const n = [...p]
        n[i] = k
        return n
      })
      // A wrong answer puts the question back on the "to revisit" list.
      if (k !== item.answer) markStatus(item.q.id, 'revise')
    },
    [item, answered, i, markStatus],
  )

  const next = useCallback(() => {
    if (!answered) return
    setShowFull(false)
    if (i + 1 >= items.length) setPhase('done')
    else setI(i + 1)
  }, [answered, i, items.length])

  useEffect(() => {
    if (phase !== 'play') return
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select')) return
      const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase())
      if (k >= 0 && !e.metaKey && !e.ctrlKey) return choose(k)
      if (e.key === 'Enter' || e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, choose, next])

  const codeNeeded = needsCode || (status?.enabled && status?.needsCode && !getAccessCode())
  if (status === null) return <p className="muted">Connecting to the AI…</p>
  if (!status.enabled || codeNeeded)
    return (
      <div className="quiz">
        <p>Quiz mode uses the AI to write the questions.</p>
        <AISetup status={status} needsCode={codeNeeded} onReady={() => { setNeedsCode(false); setError(null); refresh() }} />
      </div>
    )

  if (phase === 'setup' || phase === 'loading')
    return (
      <div className="quiz quiz-setup">
        <h2>Quiz yourself on {sectionName}</h2>
        <p className="muted">
          The AI writes multiple-choice questions from the answers in this section, so the right option always matches the notes.
          It uses the {pool.length} question{pool.length === 1 ? '' : 's'} your filters show. Wrong answers go to your “to revisit” list.
        </p>
        {hasCode && (
          <div className="quiz-kinds" role="radiogroup" aria-label="Quiz type">
            <button role="radio" aria-checked={kind === 'concept'} className={kind === 'concept' ? 'on' : ''} onClick={() => setKind('concept')}>
              <strong>Concepts</strong>
              <span>Multiple choice on the ideas</span>
            </button>
            <button role="radio" aria-checked={kind === 'bug'} className={kind === 'bug' ? 'on' : ''} onClick={() => setKind('bug')}>
              <strong>Spot the bug</strong>
              <span>A real solution with one bug planted. Pick the fix.</span>
            </button>
          </div>
        )}
        <div className="quiz-count">
          <span className="muted small">Questions</span>
          {counts.map((n) => (
            <button key={n} className={count === n ? 'on' : ''} onClick={() => setCount(n)}>
              {n}
            </button>
          ))}
        </div>
        {error && <p className="error">{error}</p>}
        <div className="btn-row">
          <button className="btn primary" disabled={phase === 'loading' || !pool.length} onClick={() => start()}>
            {phase === 'loading' ? 'Writing your quiz…' : 'Start quiz'}
          </button>
          <button className="link-btn" onClick={onExit}>back to list</button>
        </div>
        {phase === 'loading' && <p className="muted small">This takes about 5–15 seconds.</p>}
      </div>
    )

  if (phase === 'done') {
    const score = items.filter((it, k) => picks[k] === it.answer).length
    const missed = items.filter((it, k) => picks[k] !== it.answer)
    const pct = Math.round((score / items.length) * 100)
    return (
      <div className="quiz fc-done">
        <h2>
          {score} / {items.length}
        </h2>
        <p className="muted">
          {pct >= 90 ? 'Excellent.' : pct >= 70 ? 'Good, a few gaps to close.' : pct >= 40 ? 'Some solid parts. Revise the ones you missed.' : 'Worth another pass through these.'}
          {missed.length > 0 && ' The ones you missed are now on your “to revisit” list.'}
        </p>
        {missed.length > 0 && (
          <ul className="quiz-missed">
            {missed.map((it) => (
              <li key={it.q.id}>
                <Link to={`/s/${sectionId}#${encodeURIComponent(it.q.id)}`} onClick={onExit}>
                  <InlineText text={it.q.question} />
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div className="btn-row">
          {missed.length > 0 && (
            <button className="btn primary" onClick={() => start(missed.map((it) => it.q), items[0].kind, missed.length)}>
              New quiz on the {missed.length} I missed
            </button>
          )}
          <button className="btn" onClick={() => start()}>New quiz</button>
          <button className="link-btn" onClick={onExit}>back to list</button>
        </div>
      </div>
    )
  }

  const right = answered && picked === item.answer
  return (
    <div className="quiz fc">
      <div className="fc-meta">
        <span>
          {sectionName} · {item.kind === 'bug' ? 'Spot the bug' : 'Quiz'}
        </span>
        <span>
          {i + 1} / {items.length}
        </span>
      </div>
      <div className="fc-bar">
        <i style={{ width: `${((i + (answered ? 1 : 0)) / items.length) * 100}%` }} />
      </div>

      {item.kind === 'bug' ? (
        <>
          <h2 className="quiz-q">
            <InlineText text={item.prompt} />
          </h2>
          <p className="muted small">This solution has one bug. Which change fixes it?</p>
          <Markdown>{'```' + item.language + '\n' + item.code + '\n```'}</Markdown>
        </>
      ) : (
        <h2 className="quiz-q">
          <InlineText text={item.prompt} />
        </h2>
      )}

      <ol className="quiz-options">
        {item.options.map((o, k) => {
          const cls = !answered ? '' : k === item.answer ? 'right' : k === picked ? 'wrong' : 'dim'
          return (
            <li key={k}>
              <button className={cls} onClick={() => choose(k)} disabled={answered} aria-pressed={picked === k}>
                <span className="quiz-letter">{LETTERS[k]}</span>
                <span>
                  <InlineText text={o} />
                </span>
                {answered && k === item.answer && <span className="quiz-mark" aria-label="correct">✓</span>}
                {answered && k === picked && k !== item.answer && <span className="quiz-mark" aria-label="your answer, wrong">✗</span>}
              </button>
            </li>
          )
        })}
      </ol>

      {answered && (
        <div className={`quiz-feedback ${right ? 'right' : 'wrong'}`}>
          <p className="quiz-verdict">{right ? 'Correct.' : `Not quite. The answer is ${LETTERS[item.answer]}.`}</p>
          {item.explanation && <Markdown>{item.explanation}</Markdown>}
          <button className="link-btn" onClick={() => setShowFull((s) => !s)}>
            {showFull ? 'hide the full answer' : 'see the full answer from the notes'}
          </button>
          {showFull && (
            <div className="quiz-full">
              <p className="small">
                <strong>
                  <InlineText text={item.q.question} />
                </strong>
              </p>
              <Markdown>{item.q.answer}</Markdown>
            </div>
          )}
        </div>
      )}

      <div className="fc-controls">
        {answered ? (
          <button className="btn primary" onClick={next}>
            {i + 1 >= items.length ? 'See score' : 'Next question'}
          </button>
        ) : (
          <button className="link-btn" onClick={onExit}>stop</button>
        )}
      </div>
      <p className="hint">1–4 or A–D to answer · enter for the next question</p>
    </div>
  )
}
