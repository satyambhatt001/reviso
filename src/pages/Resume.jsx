import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { askAI, useAIStatus, getAccessCode } from '../lib/ai.js'
import { useResume, parseJsonArray } from '../lib/resume.js'
import ResumeBox from '../components/ResumeBox.jsx'
import { shuffle } from '../lib/store.jsx'
import AISetup from '../components/AISetup.jsx'
import ChatThread from '../components/ChatThread.jsx'
import Markdown from '../components/Markdown.jsx'
import QuestionItem from '../components/QuestionItem.jsx'
import Flashcards from '../components/Flashcards.jsx'
import { MockInterview } from './AICoach.jsx'

const TABS = [
  ['questions', 'Likely questions'],
  ['interview', 'Mock interview'],
  ['feedback', 'Feedback'],
  ['job', 'Job match'],
]

export default function Resume() {
  const r = useResume()
  const [params, setParams] = useSearchParams()
  const tab = TABS.some(([k]) => k === params.get('tab')) ? params.get('tab') : 'questions'
  const [status, refresh] = useAIStatus()
  const [needsCode, setNeedsCode] = useState(false)
  const codeNeeded = needsCode || (status?.enabled && status?.needsCode && !getAccessCode())
  const onAuthError = (e) => e?.needsCode && setNeedsCode(true)

  return (
    <div className="page narrow">
      <h1>Resume</h1>
      <p className="lede">
        Most interviews start with "walk me through your resume", and the follow-ups come from whatever's on it. Upload it
        once and use it to prepare.
      </p>

      <ResumeBox r={r} />

      {r.resume && (
        <>
          <div className="tabs">
            {TABS.map(([k, label]) => (
              <button key={k} className={tab === k ? 'on' : ''} onClick={() => setParams(k === 'questions' ? {} : { tab: k })}>
                {label}
              </button>
            ))}
          </div>

          {status === null ? (
            <p className="muted">Connecting…</p>
          ) : !status.enabled || codeNeeded ? (
            <AISetup status={status} needsCode={codeNeeded} onReady={() => { setNeedsCode(false); refresh() }} />
          ) : tab === 'questions' ? (
            <LikelyQuestions r={r} onAuthError={onAuthError} />
          ) : tab === 'interview' ? (
            <MockInterview key="resume" resume={r.resume} onAuthError={onAuthError} />
          ) : tab === 'feedback' ? (
            <Feedback resume={r.resume} onAuthError={onAuthError} />
          ) : (
            <JobMatch resume={r.resume} onAuthError={onAuthError} />
          )}
        </>
      )}
    </div>
  )
}

function LikelyQuestions({ r, onAuthError }) {
  const [items, setItems] = useState([])
  const [picked, setPicked] = useState(() => new Set())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [open, setOpen] = useState(() => new Set())
  const [deck, setDeck] = useState(null)
  const [k, setK] = useState(0)

  const generate = async () => {
    setLoading(true)
    setError(null)
    try {
      const reply = await askAI({
        mode: 'resume_questions',
        context: { resume: r.resume.text, avoid: r.saved.map((q) => q.question) },
        messages: [{ role: 'user', content: 'Give me the questions.' }],
      })
      const list = parseJsonArray(reply)
      setItems(list)
      setPicked(new Set(list.map((_, i) => i)))
    } catch (e) {
      onAuthError(e)
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  if (deck) {
    return (
      <Flashcards key={k} deck={deck} title="Resume questions" onExit={() => setDeck(null)} onRestart={(d) => { setDeck(shuffle(d)); setK(k + 1) }} />
    )
  }

  return (
    <div>
      <p className="muted">
        The AI reads the resume and lists what an interviewer would most likely ask, each with a suggested answer built from
        what's actually on it. Save the useful ones and they become flashcards. Anything in [brackets] is a detail to fill in
        yourself.
      </p>
      <div className="row-gap">
        <button className="btn primary" onClick={generate} disabled={loading}>
          {loading ? 'Reading the resume…' : items.length ? 'Generate more' : 'Generate likely questions'}
        </button>
      </div>
      {error && <p className="chat-error">{error}</p>}

      {items.length > 0 && (
        <div className="generated">
          {items.map((it, i) => (
            <div key={i} className="gen-item">
              <label className="check">
                <input
                  type="checkbox"
                  checked={picked.has(i)}
                  onChange={() =>
                    setPicked((p) => {
                      const n = new Set(p)
                      n.has(i) ? n.delete(i) : n.add(i)
                      return n
                    })
                  }
                />
                <strong>{it.question}</strong>
              </label>
              {it.why && <p className="muted small gen-why">Why they ask: {it.why}</p>}
              {it.answer && (
                <div className="gen-answer">
                  <p className="gen-label">Suggested answer</p>
                  <Markdown>{it.answer}</Markdown>
                </div>
              )}
              {it.tips?.length > 0 && (
                <div className="gen-answer">
                  <p className="gen-label">Tips</p>
                  <ul className="gen-tips">
                    {it.tips.map((t, k) => (
                      <li key={k}>{t.replace(/^[-*]\s*/, '')}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <div className="row-gap">
            <button
              className="btn"
              disabled={!picked.size}
              onClick={() => {
                r.addQuestions(items.filter((_, i) => picked.has(i)))
                setItems([])
              }}
            >
              Save {picked.size} selected
            </button>
            <button className="link-btn" onClick={() => setItems([])}>
              discard
            </button>
          </div>
        </div>
      )}

      <div className="block-head saved-head">
        <h2>Saved ({r.saved.length})</h2>
        {r.saved.length > 0 && (
          <button className="btn sm" onClick={() => { setDeck(shuffle(r.saved)); setK(k + 1) }}>
            Go through as flashcards
          </button>
        )}
      </div>
      {r.saved.length === 0 ? (
        <p className="muted">Nothing saved yet.</p>
      ) : (
        <ol className="qlist">
          {r.saved.map((q, i) => (
            <QuestionItem
              key={q.id}
              q={q}
              n={i + 1}
              open={open.has(q.id)}
              onRemove={r.removeQuestion}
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
      )}
    </div>
  )
}

const FEEDBACK_STARTERS = [
  'Review it like a recruiter would',
  'Rewrite my three weakest bullet points',
  "What's missing for a software engineering internship?",
  'Help me write a 60-second "walk me through your resume"',
]

function Feedback({ resume, onAuthError }) {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const send = async (text) => {
    const prev = messages
    const next = [...prev, { role: 'user', content: text }]
    setMessages(next)
    setLoading(true)
    setError(null)
    try {
      const reply = await askAI({ mode: 'resume_chat', context: { resume: resume.text }, messages: next })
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
    <ChatThread
      messages={messages}
      onSend={send}
      loading={loading}
      error={error}
      assistantName="Reviewer"
      suggestions={messages.length ? [] : FEEDBACK_STARTERS}
      placeholder="Ask about the resume…"
      emptyState={<p className="muted">The reviewer can see the resume. It won't make up numbers; where a metric would help it leaves a placeholder like [X%].</p>}
    />
  )
}

function JobMatch({ resume, onAuthError }) {
  const [jd, setJd] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const run = async () => {
    setLoading(true)
    setError(null)
    try {
      const reply = await askAI({
        mode: 'jd_match',
        context: { resume: resume.text, jd },
        messages: [{ role: 'user', content: 'Compare my resume with this job description.' }],
      })
      setResult(reply)
    } catch (e) {
      onAuthError(e)
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <p className="muted">Paste the job description. The AI compares it with the resume: what matches, what's missing, and what they'll probably ask.</p>
      <textarea className="resume-text" rows={8} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job description…" />
      <div className="row-gap">
        <button className="btn primary" onClick={run} disabled={loading || jd.trim().length < 80}>
          {loading ? 'Comparing…' : 'Check the match'}
        </button>
        {jd.trim().length > 0 && jd.trim().length < 80 && <span className="muted small">Paste the full description.</span>}
      </div>
      {error && <p className="chat-error">{error}</p>}
      {result && (
        <div className="jd-result">
          <Markdown>{result}</Markdown>
        </div>
      )}
    </div>
  )
}
