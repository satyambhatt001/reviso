import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { sections, sectionMap, fullQuestion } from '../lib/data.js'
import { useStore, shuffle } from '../lib/store.jsx'
import { askAI, parseScore, useAIStatus, getAccessCode } from '../lib/ai.js'
import { useResume } from '../lib/resume.js'
import ChatThread from '../components/ChatThread.jsx'
import AISetup from '../components/AISetup.jsx'
import InlineText from '../components/InlineText.jsx'
import QuestionSource from '../components/QuestionSource.jsx'
import VoiceInterview from './VoiceInterview.jsx'
import ShareSession from '../components/ShareSession.jsx'
import { useAccount } from '../lib/account.jsx'
import { newSessionId } from '../lib/api.js'

export default function AICoach() {
  const [params, setParams] = useSearchParams()
  const tab = ['chat', 'typed'].includes(params.get('tab')) ? params.get('tab') : 'voice'
  const [status, refresh] = useAIStatus()
  const [needsCode, setNeedsCode] = useState(false)

  const codeNeeded = needsCode || (status?.enabled && status?.needsCode && !getAccessCode())
  const onAuthError = (e) => e?.needsCode && setNeedsCode(true)

  return (
    <div className="page narrow">
      <h1>AI interview practice</h1>

      <div className="tabs">
        <button className={tab === 'voice' ? 'on' : ''} onClick={() => setParams({})}>
          Voice interview
        </button>
        <button className={tab === 'typed' ? 'on' : ''} onClick={() => setParams({ tab: 'typed' })}>
          Typed interview
        </button>
        <button className={tab === 'chat' ? 'on' : ''} onClick={() => setParams({ tab: 'chat' })}>
          Ask a doubt
        </button>
      </div>

      {status === null ? (
        <p className="muted">Connecting…</p>
      ) : !status.enabled || codeNeeded ? (
        <AISetup
          status={status}
          needsCode={codeNeeded}
          onReady={() => {
            setNeedsCode(false)
            refresh()
          }}
        />
      ) : tab === 'voice' ? (
        <VoiceInterview onAuthError={onAuthError} />
      ) : tab === 'typed' ? (
        <MockInterview onAuthError={onAuthError} />
      ) : (
        <DoubtChat onAuthError={onAuthError} />
      )}
    </div>
  )
}

const RESUME_FOCUS = [
  ['mixed', 'A mix', 'like a real first round'],
  ['projects', 'Project deep-dives', 'architecture, decisions, what went wrong'],
  ['skills', 'Skills I listed', 'technical questions on the tech stack'],
  ['behavioural', 'Behavioural', 'teamwork, conflict, ownership, using my experiences'],
]

// Typed mock interview. On the Resume page it gets `resume` and only asks about the resume.
export function MockInterview({ onAuthError, resume: fixedResume }) {
  const { markStatus } = useStore()
  const { recordAttempt } = useAccount()
  const session = useRef({ id: null, saved: new Set(), saves: [] })
  const r = useResume()
  const resume = fixedResume || r.resume

  const [phase, setPhase] = useState('setup') // setup | live | summary
  const [source, setSource] = useState(resume ? 'resume' : 'sections') // sections | resume
  const [picked, setPicked] = useState(
    () => new Set(sections.filter((s) => s.questions.length && !s.private && s.id !== 'puzzles').map((s) => s.id)),
  )
  const [resumeFocus, setResumeFocus] = useState('mixed')
  const [count, setCount] = useState(5)

  const [rounds, setRounds] = useState([]) // { q, messages, score }
  const [cur, setCur] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [plan, setPlan] = useState([])

  const pool = useMemo(() => sections.filter((s) => picked.has(s.id)).flatMap((s) => s.questions), [picked])
  const round = rounds[cur]

  const generateResumeQuestion = async (prev) => {
    if (!resume?.text) {
      setError("Your resume isn't saved in this browser any more. Upload it again under 'My resume' and restart the interview.")
      return
    }
    setLoading(true)
    setError(null)
    try {
      const text = await askAI({
        mode: 'generate',
        context: { resume: resume.text, focus: resumeFocus, avoid: prev.map((x) => x.q.question) },
        messages: [{ role: 'user', content: 'Ask me the next interview question.' }],
      })
      const question = text.replace(/^["'\s]+|["'\s]+$/g, '').replace(/^question\s*\d*\s*[:.-]\s*/i, '')
      setRounds([...prev, { q: { question, reference: '', section: 'resume' }, messages: [], score: null }])
      setCur(prev.length)
    } catch (e) {
      onAuthError(e)
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const fromNotes = (q) => ({ q: { ...q, question: fullQuestion(q), reference: q.answer }, messages: [], score: null })

  const start = () => {
    session.current = { id: newSessionId(), saved: new Set(), saves: [] }
    setRounds([])
    setCur(0)
    setError(null)
    setPhase('live')
    if (source === 'sections') {
      const deck = shuffle(pool).slice(0, count)
      setPlan(deck)
      setRounds([fromNotes(deck[0])])
    } else {
      setPlan(Array.from({ length: count }, () => 'resume'))
      generateResumeQuestion([])
    }
  }

  const answer = async (text) => {
    const history = round.messages
    const next = [...history, { role: 'user', content: text }]
    const update = (msgs, score) =>
      setRounds((rs) => rs.map((x, i) => (i === cur ? { ...x, messages: msgs, score: score ?? x.score } : x)))
    update(next)
    setLoading(true)
    setError(null)
    try {
      const reply = await askAI({
        mode: 'evaluate',
        context: {
          section: sectionMap[round.q.section]?.full,
          question: round.q.question,
          reference: round.q.reference,
          resume: source === 'resume' ? resume?.text : undefined,
        },
        messages: next.map(({ role, content }) => ({ role, content })),
      })
      const { score, body } = parseScore(reply)
      update([...next, { role: 'assistant', content: body, score }], score)
    } catch (e) {
      onAuthError(e)
      setError(e.message)
      update(history)
    } finally {
      setLoading(false)
    }
  }

  // feed the result back into revision progress
  const finishRound = () => {
    const x = rounds[cur]
    // keep a record of the answer in the account (once per question)
    if (x && x.score != null && !session.current.saved.has(cur)) {
      session.current.saved.add(cur)
      const feedback = [...x.messages].reverse().find((m) => m.role === 'assistant')?.content || ''
      session.current.saves.push(
        recordAttempt({
          sessionId: session.current.id,
          mode: 'typed',
          source,
          ...(x.q.id ? { qid: x.q.id } : {}),
          section: x.q.section,
          question: x.q.question.slice(0, 4000),
          answer: x.messages.filter((m) => m.role === 'user').map((m) => m.content).join('\n\n').slice(0, 10000),
          score: Math.max(0, Math.min(10, x.score)),
          outOf: 10,
          feedback: feedback.slice(0, 8000),
        }),
      )
    }
    if (x?.q.id && x.score != null) {
      if (x.score < 6) markStatus(x.q.id, 'revise')
      else if (x.score >= 8) markStatus(x.q.id, 'known')
    }
  }

  const nextQuestion = () => {
    finishRound()
    const n = cur + 1
    if (n >= plan.length) return setPhase('summary')
    setError(null)
    if (source === 'sections') {
      setRounds((rs) => [...rs, fromNotes(plan[n])])
      setCur(n)
    } else {
      generateResumeQuestion(rounds)
    }
  }

  if (phase === 'setup') {
    const canStart = source === 'resume' ? Boolean(resume) : pool.length > 0
    return (
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          start()
        }}
      >
        {!fixedResume && <QuestionSource source={source} setSource={setSource} r={r} picked={picked} setPicked={setPicked} />}

        {source === 'resume' && resume && (
          <fieldset>
            <legend>What to focus on</legend>
            <div className="radio-list">
              {RESUME_FOCUS.map(([k, label, sub]) => (
                <label key={k} className="radio">
                  <input type="radio" name="rfocus" checked={resumeFocus === k} onChange={() => setResumeFocus(k)} />
                  <span>
                    {label} <span className="muted">({sub})</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend>Length</legend>
          <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {[3, 5, 8, 10].map((n) => (
              <option key={n} value={n}>
                {n} questions
              </option>
            ))}
          </select>
        </fieldset>

        <div className="form-foot">
          <button className="btn primary" disabled={!canStart}>
            Start interview
          </button>
          <span className="muted small">
            {source === 'resume' && !resume ? 'Upload or paste your resume above first.' : "Type answers the way you'd say them out loud."}
          </span>
        </div>
      </form>
    )
  }

  if (phase === 'summary') {
    const scored = rounds.filter((x) => x.score != null)
    const avg = scored.length ? scored.reduce((a, x) => a + x.score, 0) / scored.length : null
    const weak = scored.filter((x) => x.q.id && x.score < 6).length
    return (
      <div className="summary">
        <h2>{avg === null ? 'No answers graded.' : `Average: ${avg.toFixed(1)} / 10`}</h2>
        <p className="muted">
          {scored.length} of {rounds.length} answered
          {weak > 0 && `. ${weak} got added to the revisit list`}.
        </p>
        <table className="plain-table">
          <thead>
            <tr>
              <th>Question</th>
              <th className="num">Score</th>
            </tr>
          </thead>
          <tbody>
            {rounds.map((x, i) => (
              <tr key={i}>
                <td>
                  <InlineText text={x.q.question.split('\n\n')[0]} />
                  <div className="muted small">{sectionMap[x.q.section]?.name}</div>
                </td>
                <td className={`num score ${x.score == null ? '' : x.score >= 8 ? 'hi' : x.score >= 5 ? 'mid' : 'lo'}`}>
                  {x.score == null ? 'skipped' : x.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="btn-row">
          <button className="btn primary" onClick={() => setPhase('setup')}>
            Another round
          </button>
          {weak > 0 && <Link to="/sprint?focus=revise">Drill the ones to revisit →</Link>}
        </div>
        <ShareSession sessionId={session.current.id} saved={session.current.saved.size > 0} beforeShare={() => Promise.all(session.current.saves)} />
      </div>
    )
  }

  const answered = round?.messages.some((m) => m.role === 'assistant')
  const title = round ? round.q.question.split('\n\n')[0] : ''
  const msgs = round
    ? [
        { role: 'assistant', name: 'Interviewer', content: round.q.prompt ? `**${title}**\n\n${round.q.prompt}` : `**${title}**` },
        ...round.messages.map((m) => (m.role === 'assistant' ? { ...m, name: 'Interviewer' } : m)),
      ]
    : []

  return (
    <div className="interview">
      <div className="fc-meta">
        <span>
          Question {Math.min(cur + 1, plan.length)} of {plan.length}
          {round && ` · ${sectionMap[round.q.section]?.name}`}
        </span>
        <button className="link-btn" onClick={() => { finishRound(); setPhase('summary') }}>
          end interview
        </button>
      </div>
      <div className="fc-bar">
        <i style={{ width: `${(cur / Math.max(1, plan.length)) * 100}%` }} />
      </div>
      <ChatThread
        messages={msgs}
        onSend={answer}
        loading={loading}
        error={error}
        onRetry={!round ? () => generateResumeQuestion(rounds) : undefined}
        disabled={!round}
        assistantName="Interviewer"
        placeholder={answered ? 'Answer the follow-up, or move on…' : 'Your answer…'}
        suggestions={round && !answered && !loading ? ["I don't know this one"] : []}
        footer={
          <div className="interview-next">
            <button className={`btn ${answered ? 'primary' : ''}`} onClick={nextQuestion} disabled={loading}>
              {cur + 1 >= plan.length ? 'Finish' : answered ? 'Next question' : 'Skip'}
            </button>
          </div>
        }
      />
    </div>
  )
}

const CHAT_KEY = 'reviso:chat'
const STARTERS = [
  'Process vs thread, with an example',
  'How do I spot a DP problem quickly?',
  'Give me a 1-hour revision plan for C++ OOP',
  'Ask me 3 JavaScript questions, one at a time',
]

function DoubtChat({ onAuthError }) {
  const [focus, setFocus] = useState('')
  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CHAT_KEY)) || []
    } catch {
      return []
    }
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-40)))
    } catch {
      /* storage blocked, keep it in memory */
    }
  }, [messages])

  const send = async (text) => {
    const prev = messages
    const next = [...prev, { role: 'user', content: text }]
    setMessages(next)
    setLoading(true)
    setError(null)
    try {
      const reply = await askAI({ mode: 'tutor', context: { section: focus ? sectionMap[focus]?.full : '' }, messages: next })
      setMessages([...next, { role: 'assistant', content: reply }])
    } catch (e) {
      onAuthError(e)
      setError(e.message)
      setMessages(prev)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="toolbar">
        <label className="inline-label">
          Topic{' '}
          <select value={focus} onChange={(e) => setFocus(e.target.value)}>
            <option value="">Anything</option>
            {sections.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        {messages.length > 0 && (
          <button className="link-btn" onClick={() => setMessages([])}>
            clear chat
          </button>
        )}
      </div>
      <ChatThread
        messages={messages}
        onSend={send}
        loading={loading}
        error={error}
        suggestions={messages.length ? [] : STARTERS}
        placeholder="Ask something… (shift+enter for a new line)"
        emptyState={<p className="muted">Nothing here yet. Ask a concept you're unsure about, or say “quiz me on hashing”.</p>}
      />
    </div>
  )
}
