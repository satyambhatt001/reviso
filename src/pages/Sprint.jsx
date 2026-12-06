import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { sections } from '../lib/data.js'
import { useStore, shuffle } from '../lib/store.jsx'
import Flashcards from '../components/Flashcards.jsx'

const FOCUS = [
  ['all', 'Everything', 'a random mix'],
  ['unseen', 'Not marked yet', "questions you haven't gone through"],
  ['revise', 'To revisit', 'the ones you got wrong before'],
  ['star', 'Starred', 'your hand-picked list'],
  ['important', 'Must know', 'questions tagged @important in the notes'],
]

export default function Sprint() {
  const { state } = useStore()
  const [params] = useSearchParams()
  const [picked, setPicked] = useState(() => new Set(sections.filter((s) => s.questions.length).map((s) => s.id)))
  const [focus, setFocus] = useState(params.get('focus') || 'all')
  const [count, setCount] = useState(20)
  const [deck, setDeck] = useState(null)
  const [deckKey, setDeckKey] = useState(0)

  const pool = useMemo(
    () =>
      sections
        .filter((s) => picked.has(s.id))
        .flatMap((s) => s.questions)
        .filter((q) => {
          const p = state.progress[q.id] || {}
          if (focus === 'unseen') return !p.s
          if (focus === 'revise') return p.s === 'revise'
          if (focus === 'star') return p.star
          if (focus === 'important') return q.important
          return true
        }),
    [picked, focus, state.progress],
  )

  const start = (d) => {
    setDeck(d)
    setDeckKey((k) => k + 1)
  }

  if (deck) {
    return (
      <div className="page narrow">
        <Flashcards key={deckKey} deck={deck} title="Sprint" onExit={() => setDeck(null)} onRestart={(d) => start(shuffle(d))} />
      </div>
    )
  }

  const toggle = (id) =>
    setPicked((p) => {
      const n = new Set(p)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })

  const size = count === 0 ? pool.length : Math.min(count, pool.length)

  return (
    <div className="page narrow">
      <h1>Sprint</h1>
      <p className="lede">A shuffled deck from whichever sections you pick. Handy for the last hour before an interview.</p>

      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          const d = shuffle(pool)
          start(count === 0 ? d : d.slice(0, count))
        }}
      >
        <fieldset>
          <legend>
            Sections{' '}
            <span className="legend-links">
              <button type="button" className="link-btn" onClick={() => setPicked(new Set(sections.map((s) => s.id)))}>all</button>
              {' / '}
              <button type="button" className="link-btn" onClick={() => setPicked(new Set())}>none</button>
            </span>
          </legend>
          <div className="check-grid">
            {sections.map((s) => (
              <label key={s.id} className="check">
                <input type="checkbox" checked={picked.has(s.id)} onChange={() => toggle(s.id)} />
                {s.name} <span className="muted">({s.questions.length})</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Which questions</legend>
          <div className="radio-list">
            {FOCUS.map(([k, label, sub]) => (
              <label key={k} className="radio">
                <input type="radio" name="focus" checked={focus === k} onChange={() => setFocus(k)} />
                <span>
                  {label} <span className="muted">({sub})</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>How many</legend>
          <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {[10, 20, 30, 50].map((n) => (
              <option key={n} value={n}>
                {n} cards
              </option>
            ))}
            <option value={0}>All of them</option>
          </select>
        </fieldset>

        <div className="form-foot">
          <button className="btn primary" disabled={!pool.length}>
            Start ({size} card{size === 1 ? '' : 's'})
          </button>
          {!pool.length && <span className="muted small">Nothing matches that combination.</span>}
        </div>
      </form>
    </div>
  )
}
