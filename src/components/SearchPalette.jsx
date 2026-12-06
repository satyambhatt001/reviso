import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InlineText from './InlineText.jsx'
import { allQuestions, sectionMap } from '../lib/data.js'

function score(q, terms) {
  const hay = q.question.toLowerCase()
  const body = (q.prompt + ' ' + q.answer + ' ' + q.asked.join(' ')).toLowerCase()
  const tags = q.tags.join(' ')
  let s = 0
  for (const t of terms) {
    if (hay.includes(t)) s += 10
    else if (tags.includes(t)) s += 6
    else if (body.includes(t)) s += 2
    else return 0
  }
  return s
}

export default function SearchPalette({ onClose }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    inputRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!terms.length) return []
    return allQuestions
      .map((q) => [q, score(q, terms)])
      .filter(([, s]) => s > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 40)
      .map(([q]) => q)
  }, [query])

  useEffect(() => setActive(0), [query])

  useEffect(() => {
    listRef.current?.querySelector('.active')?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = (q) => {
    onClose()
    navigate(`/s/${q.section}#${q.id}`)
  }

  const onKey = (e) => {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter' && results[active]) go(results[active])
  }

  return (
    <div className="palette-scrim" onMouseDown={onClose}>
      <div className="palette" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Search questions">
        <div className="palette-input">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKey}
            placeholder={`Search ${allQuestions.length} questions`}
          />
          <kbd>Esc</kbd>
        </div>
        <div className="palette-list" ref={listRef}>
          {query && !results.length && <div className="palette-empty">No questions match “{query}”.</div>}
          {!query && <div className="palette-empty">Searches questions, answers and tags in every section. Try "virtual" or "overfitting".</div>}
          {results.map((q, idx) => {
            const sec = sectionMap[q.section]
            return (
              <button
                key={q.id}
                className={`palette-item ${idx === active ? 'active' : ''}`}
                onMouseEnter={() => setActive(idx)}
                onClick={() => go(q)}
              >
                <span className="pi-text"><InlineText text={q.question} /></span>
                <span className="pi-sec">{sec.name}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
