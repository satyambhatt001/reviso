import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { sectionMap } from '../lib/data.js'
import { useStore, statsFor, shuffle } from '../lib/store.jsx'
import QuestionItem from '../components/QuestionItem.jsx'
import Flashcards from '../components/Flashcards.jsx'
import Quiz from '../components/Quiz.jsx'
import NotFound from './NotFound.jsx'
import { useAccount } from '../lib/account.jsx'

export default function Section() {
  const { id } = useParams()
  const { hash } = useLocation()
  const base = sectionMap[id]
  const { state, resetSection } = useStore()
  const { customFor, custom, user } = useAccount()
  // the section's own questions plus any you added (they get a "mine" label)
  const sec = useMemo(() => {
    if (!base) return base
    const mine = customFor(id)
    if (base.mine) return { ...base, questions: mine } // a section you made: all its questions are yours
    return mine.length ? { ...base, questions: [...base.questions, ...mine] } : base
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, id, custom])

  const [mode, setMode] = useState('list')
  const [open, setOpen] = useState(() => new Set())
  const [expandAll, setExpandAll] = useState(false)
  const [status, setStatus] = useState('all')
  const [diff, setDiff] = useState('all')
  const [tag, setTag] = useState('')
  const [group, setGroup] = useState('')
  const [order, setOrder] = useState('asked') // asked | file
  const [q, setQ] = useState('')
  const [deck, setDeck] = useState(null)
  const [deckKey, setDeckKey] = useState(0)
  const [flash, setFlash] = useState(null)
  const refs = useRef({})

  const clearFilters = () => {
    setGroup('')
    setStatus('all')
    setDiff('all')
    setTag('')
    setQ('')
  }

  useEffect(() => {
    setMode('list')
    setOpen(new Set())
    setExpandAll(false)
    clearFilters()
    setDeck(null)
  }, [id])

  // /s/cpp#some-question-id opens that question and scrolls to it
  useEffect(() => {
    if (!hash) return
    const qid = decodeURIComponent(hash.slice(1))
    setMode('list')
    clearFilters()
    setOpen((o) => new Set(o).add(qid))
    setFlash(qid)
    const t = setTimeout(() => refs.current[qid]?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60)
    const t2 = setTimeout(() => setFlash(null), 1800)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [hash, id])

  // subsections come from "# Heading" lines in the section's markdown file
  const groups = useMemo(() => {
    if (!sec) return []
    const counts = new Map()
    sec.questions.forEach((x) => counts.set(x.group || '', (counts.get(x.group || '') || 0) + 1))
    return [...counts.entries()]
  }, [sec])
  const showGroups = groups.length > 1

  const allTags = useMemo(() => {
    if (!sec) return []
    return [...new Set(sec.questions.flatMap((x) => x.tags))].sort()
  }, [sec])

  const filtered = useMemo(() => {
    if (!sec) return []
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
    return sec.questions.filter((x) => {
      const p = state.progress[x.id] || {}
      if (group && (x.group || '') !== group) return false
      if (status === 'unseen' && p.s) return false
      if ((status === 'revise' || status === 'known') && p.s !== status) return false
      if (status === 'star' && !p.star) return false
      if (status === 'must' && !x.important) return false
      if (diff !== 'all' && x.difficulty !== diff) return false
      if (tag && !x.tags.includes(tag)) return false
      if (terms.length) {
        const hay = (x.question + ' ' + x.prompt + ' ' + x.answer + ' ' + x.tags.join(' ') + ' ' + x.asked.join(' ')).toLowerCase()
        if (!terms.every((t) => hay.includes(t))) return false
      }
      return true
    })
  }, [sec, state.progress, status, diff, tag, q, group])

  const grouped = useMemo(() => {
    const out = []
    for (const x of filtered) {
      const g = showGroups ? x.group || '' : null
      if (!out.length || out[out.length - 1][0] !== g) out.push([g, []])
      out[out.length - 1][1].push(x)
    }
    // most asked first inside each subsection; ties keep the file order
    const rank = { high: 0, medium: 1, low: 2 }
    if (order === 'asked') for (const [, items] of out) items.sort((a, b) => rank[a.frequency] - rank[b.frequency] || a.index - b.index)
    return out
  }, [filtered, showGroups, order])

  if (!sec) return <NotFound />

  const st = statsFor(sec.questions, state.progress)
  const hasDiff = sec.questions.some((x) => x.difficulty)
  const filtering = status !== 'all' || diff !== 'all' || tag || q || group

  const startCards = (list) => {
    document.activeElement?.blur()
    setDeck(shuffle(list))
    setDeckKey((k) => k + 1)
    setMode('cards')
  }

  const toggle = (qid) =>
    setOpen((o) => {
      const n = new Set(o)
      n.has(qid) ? n.delete(qid) : n.add(qid)
      return n
    })

  return (
    <div className="page">
      <p className="crumb">
        <Link to="/">← All sections</Link>
      </p>
      <h1>{sec.full}</h1>
      {sec.blurb && <p className="lede">{sec.blurb}</p>}
      <p className="muted small">
        {st.total} questions · {st.known} known · {st.revise} to revisit
        {user && (
          <>
            {' · '}
            <Link to={`/mine?section=${id}`}>add your own</Link>
          </>
        )}
        {sec.mine && (
          <>
            {' · '}
            <Link to={`/my-sections/${id}`}>upload notes &amp; manage</Link>
          </>
        )}
        {(st.known > 0 || st.revise > 0) && (
          <>
            {' · '}
            <button
              className="link-btn"
              onClick={() => {
                if (confirm(`Clear known/revisit marks for ${sec.name}? Stars stay.`)) resetSection(sec.questions.map((x) => x.id))
              }}
            >
              reset
            </button>
          </>
        )}
      </p>

      <div className="toolbar">
        <div className="tabs">
          <button className={mode === 'list' ? 'on' : ''} onClick={() => setMode('list')}>
            List
          </button>
          <button className={mode === 'cards' ? 'on' : ''} onClick={() => startCards(filtered)}>
            Flashcards
          </button>
          <button className={mode === 'quiz' ? 'on' : ''} onClick={() => { document.activeElement?.blur(); setMode('quiz') }}>
            Quiz
          </button>
        </div>
        {mode === 'list' && (
          <div className="toolbar-right">
            {st.revise > 0 && (
              <button className="link-btn" onClick={() => startCards(sec.questions.filter((x) => state.progress[x.id]?.s === 'revise'))}>
                drill the {st.revise} to revisit
              </button>
            )}
            <button className="link-btn" onClick={() => { setExpandAll((e) => !e); setOpen(new Set()) }}>
              {expandAll ? 'collapse all' : 'expand all'}
            </button>
          </div>
        )}
      </div>

      {mode === 'quiz' ? (
        <Quiz key={id} pool={filtered} sectionId={id} sectionName={group ? `${sec.full} · ${group}` : sec.full} onExit={() => setMode('list')} />
      ) : mode === 'cards' ? (
        <Flashcards key={deckKey} deck={deck || []} title={group ? `${sec.name} · ${group}` : sec.name} onExit={() => setMode('list')} onRestart={(d) => startCards(d)} />
      ) : (
        <>
          {showGroups && (
            <nav className="subsections" aria-label="Subsections">
              <button className={!group ? 'on' : ''} onClick={() => setGroup('')}>
                All <span>{sec.questions.length}</span>
              </button>
              {groups.map(([g, n]) => (
                <button key={g} className={group === g ? 'on' : ''} onClick={() => setGroup(group === g ? '' : g)}>
                  {g || sec.name} <span>{n}</span>
                </button>
              ))}
            </nav>
          )}
          <div className="filters">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Filter ${sec.name}…`} />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">All questions</option>
              <option value="unseen">Not marked yet</option>
              <option value="revise">To revisit</option>
              <option value="known">Known</option>
              <option value="star">Starred</option>
              <option value="must">Must know only</option>
            </select>
            {hasDiff && (
              <select value={diff} onChange={(e) => setDiff(e.target.value)}>
                <option value="all">Any difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            )}
            <select value={order} onChange={(e) => setOrder(e.target.value)} title="Order">
              <option value="asked">Most asked first</option>
              <option value="file">My order</option>
            </select>
            {allTags.length > 0 && (
              <select value={tag} onChange={(e) => setTag(e.target.value)}>
                <option value="">All tags</option>
                {allTags.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            )}
          </div>

          {sec.questions.length === 0 ? (
            <div className="empty">
              {sec.mine ? (
                <p>
                  No questions yet. <Link to={`/my-sections/${id}`}>Upload your notes</Link> and turn them into questions, or{' '}
                  <Link to={`/mine?section=${id}`}>add one by hand</Link>.
                </p>
              ) : (
                <p>
                  Nothing here yet. Add questions to <code>src/content/{sec.id}.md</code>.
                </p>
              )}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty">
              <p>No questions match those filters.</p>
              <button className="link-btn" onClick={clearFilters}>clear filters</button>
            </div>
          ) : (
            <>
              {filtering && (
                <p className="muted small">
                  Showing {filtered.length} of {st.total}.{' '}
                  <button className="link-btn" onClick={clearFilters}>clear</button>
                </p>
              )}
              {grouped.map(([g, items]) => (
                <section key={g ?? 'all'} className={showGroups ? 'subsection' : ''}>
                  {showGroups && (
                    <h2 className="subsection-head">
                      {g || sec.name} <span className="muted small">{items.length}</span>
                    </h2>
                  )}
                  <ol className="qlist">
                    {items.map((x, k) => (
                      <QuestionItem
                        key={x.id}
                        ref={(el) => (refs.current[x.id] = el)}
                        q={x}
                        n={k + 1}
                        open={expandAll || open.has(x.id)}
                        onToggle={() => (expandAll ? null : toggle(x.id))}
                        highlight={flash === x.id}
                      />
                    ))}
                  </ol>
                </section>
              ))}
            </>
          )}
        </>
      )}
    </div>
  )
}
