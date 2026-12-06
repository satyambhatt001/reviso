import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allQuestions } from '../lib/data.js'
import { useStore, shuffle } from '../lib/store.jsx'
import QuestionItem from '../components/QuestionItem.jsx'
import Flashcards from '../components/Flashcards.jsx'

export default function Saved() {
  const { state } = useStore()
  const [open, setOpen] = useState(() => new Set())
  const [deck, setDeck] = useState(null)
  const [k, setK] = useState(0)
  const starred = allQuestions.filter((q) => state.progress[q.id]?.star)

  const startDeck = (d) => {
    setDeck(shuffle(d))
    setK((x) => x + 1)
  }

  if (deck) {
    return (
      <div className="page narrow">
        <Flashcards key={k} deck={deck} title="Starred" onExit={() => setDeck(null)} onRestart={startDeck} />
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Starred</h1>
      <p className="lede">Questions you starred for the final pass before an interview.</p>
      {starred.length === 0 ? (
        <div className="empty">
          <p>Nothing starred yet. Open any question and hit ☆ Star to add it here.</p>
          <Link to="/">Browse sections</Link>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <span className="muted small">{starred.length} starred</span>
            <button className="btn sm" onClick={() => startDeck(starred)}>
              Go through them as flashcards
            </button>
          </div>
          <ol className="qlist">
            {starred.map((q, i) => (
              <QuestionItem
                key={q.id}
                q={q}
                n={i + 1}
                showSection
                open={open.has(q.id)}
                onToggle={() =>
                  setOpen((o) => {
                    const n = new Set(o)
                    n.has(q.id) ? n.delete(q.id) : n.add(q.id)
                    return n
                  })
                }
              />
            ))}
          </ol>
        </>
      )}
    </div>
  )
}
