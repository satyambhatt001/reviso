import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { sections, sectionMap, fullQuestion } from '../lib/data.js'
import { useStore, shuffle } from '../lib/store.jsx'
import { askAI, parseScore } from '../lib/ai.js'
import { useResume } from '../lib/resume.js'
import {
  canSpeak,
  canTranscribe,
  canRecord,
  useVoices,
  pickDefaultVoice,
  speak,
  stopSpeaking,
  useAnswerRecorder,
  deliveryStats,
} from '../lib/voice.js'
import Markdown from '../components/Markdown.jsx'
import InlineText from '../components/InlineText.jsx'
import QuestionSource from '../components/QuestionSource.jsx'
import ShareSession from '../components/ShareSession.jsx'
import { useAccount } from '../lib/account.jsx'
import { newSessionId } from '../lib/api.js'

const LANGS = [
  ['en-IN', 'English (India)'],
  ['en-US', 'English (US)'],
  ['en-GB', 'English (UK)'],
]

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

function Dots({ score }) {
  return (
    <span className="dots" aria-label={`${score} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={i <= score ? 'on' : ''} />
      ))}
    </span>
  )
}

export default function VoiceInterview({ onAuthError }) {
  const { markStatus } = useStore()
  const { recordAttempt } = useAccount()
  const session = useRef({ id: null, saved: new Set(), saves: [] })
  const r = useResume()
  const resume = r.resume
  const voices = useVoices()

  const [phase, setPhase] = useState('setup') // setup | live | summary
  const [source, setSource] = useState(r.resume ? 'resume' : 'sections') // sections | resume
  const [picked, setPicked] = useState(
    () => new Set(sections.filter((s) => s.questions.length && !s.private && s.id !== 'puzzles').map((s) => s.id)),
  )
  const [count, setCount] = useState(5)
  const [voice, setVoice] = useState('')
  const [lang, setLang] = useState('en-IN')

  const [plan, setPlan] = useState([])
  const [rounds, setRounds] = useState([]) // { q, transcript, stats, score, feedback }
  const [cur, setCur] = useState(0)
  const [step, setStep] = useState('asking') // asking | ready | recording | review | evaluating | done
  const [showText, setShowText] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const rec = useAnswerRecorder(lang)

  useEffect(() => {
    if (!voice && voices.length) setVoice(pickDefaultVoice(voices))
  }, [voices, voice])

  useEffect(() => () => stopSpeaking(), [])

  const pool = useMemo(() => sections.filter((s) => picked.has(s.id)).flatMap((s) => s.questions), [picked])
  const round = rounds[cur]

  const ask = (q) => {
    setStep('asking')
    setShowText(false)
    speak(fullQuestion(q), voice, () => setStep((s) => (s === 'asking' ? 'ready' : s)))
  }

  const addRound = (q, prev) => {
    const next = [...prev, { q, transcript: '', stats: null, score: null, feedback: '' }]
    setRounds(next)
    setCur(next.length - 1)
    rec.reset()
    ask(q)
  }

  const generate = async (sectionId, prev) => {
    if (source === 'resume' && !resume?.text) {
      setError("Your resume isn't saved in this browser any more. Upload it again under 'My resume' and restart the interview.")
      return
    }
    setLoading(true)
    setError(null)
    try {
      const avoid = prev.map((r) => r.q.question)
      const text = await askAI({
        mode: 'generate',
        context: source === 'resume' ? { resume: resume.text, focus: 'mixed', avoid } : { section: sectionMap[sectionId].full, avoid },
        messages: [{ role: 'user', content: 'Ask me the next interview question.' }],
      })
      const question = text.replace(/^["'\s]+|["'\s]+$/g, '').replace(/^question\s*\d*\s*[:.-]\s*/i, '')
      addRound({ question, answer: '', prompt: '', section: source === 'resume' ? 'resume' : sectionId }, prev)
    } catch (e) {
      onAuthError?.(e)
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const start = () => {
    session.current = { id: newSessionId(), saved: new Set(), saves: [] }
    setRounds([])
    setCur(0)
    setError(null)
    setPhase('live')
    if (source === 'sections') {
      const deck = shuffle(pool).slice(0, count)
      setPlan(deck)
      addRound(deck[0], [])
    } else {
      const p = Array.from({ length: count }, () => 'resume')
      setPlan(p)
      generate(p[0], [])
    }
  }

  const evaluate = async () => {
    const transcript = rec.transcript.trim()
    const stats = deliveryStats(transcript, rec.seconds)
    setStep('evaluating')
    setError(null)
    try {
      const reply = await askAI({
        mode: 'evaluate_voice',
        context: {
          section: sectionMap[round.q.section]?.full,
          question: fullQuestion(round.q),
          reference: round.q.answer || '',
          resume: source === 'resume' ? resume?.text : undefined,
          delivery: stats,
        },
        messages: [{ role: 'user', content: transcript }],
      })
      const { score, body } = parseScore(reply)
      setRounds((rs) => rs.map((r, i) => (i === cur ? { ...r, transcript, stats, score, feedback: body } : r)))
      setStep('done')
    } catch (e) {
      onAuthError?.(e)
      setError(e.message)
      setStep('review')
    }
  }

  const finishRound = () => {
    const r = rounds[cur]
    // keep a record of the answer in the account (once per question)
    if (r && r.score != null && !session.current.saved.has(cur)) {
      session.current.saved.add(cur)
      session.current.saves.push(
        recordAttempt({
          sessionId: session.current.id,
          mode: 'voice',
          source,
          ...(r.q.id ? { qid: r.q.id } : {}),
          section: r.q.section,
          question: fullQuestion(r.q).slice(0, 4000),
          answer: (r.transcript || '').slice(0, 10000),
          score: Math.max(0, Math.min(5, r.score)),
          outOf: 5,
          feedback: (r.feedback || '').slice(0, 8000),
        }),
      )
    }
    if (r?.q.id && r.score != null) {
      if (r.score <= 2) markStatus(r.q.id, 'revise')
      else if (r.score >= 4) markStatus(r.q.id, 'known')
    }
  }

  const next = () => {
    finishRound()
    stopSpeaking()
    const n = cur + 1
    if (n >= plan.length) {
      rec.reset()
      return setPhase('summary')
    }
    if (source === 'sections') addRound(plan[n], rounds)
    else generate(plan[n], rounds)
  }

  const end = () => {
    finishRound()
    stopSpeaking()
    rec.reset()
    setPhase('summary')
  }

  // ---------- setup ----------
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
        {(!canSpeak || !canRecord || !canTranscribe) && (
          <p className="setup-note small">
            {!canRecord
              ? "This browser can't record audio. Use Chrome or Edge for the voice interview."
              : !canTranscribe
                ? "This browser can't turn speech into text. You can still record, but you'll have to type the answer. Chrome or Edge work best."
                : "This browser can't read questions aloud; they'll be shown as text."}
          </p>
        )}

        <QuestionSource source={source} setSource={setSource} r={r} picked={picked} setPicked={setPicked} />

        <fieldset>
          <legend>Setup</legend>
          <div className="voice-settings">
            <label className="inline-label">
              Questions{' '}
              <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
                {[3, 5, 8].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            {canSpeak && voices.length > 0 && (
              <label className="inline-label">
                Interviewer voice{' '}
                <select value={voice} onChange={(e) => setVoice(e.target.value)}>
                  {voices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
                <button type="button" className="link-btn" onClick={() => speak('Hi, I will be your interviewer today. Let us begin.', voice)}>
                  test
                </button>
              </label>
            )}
            <label className="inline-label">
              My accent{' '}
              <select value={lang} onChange={(e) => setLang(e.target.value)}>
                {LANGS.map(([k, l]) => (
                  <option key={k} value={k}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </fieldset>

        <div className="form-foot">
          <button className="btn primary" disabled={!canStart || !canRecord}>
            Start voice interview
          </button>
          <span className="muted small">Chrome will ask for microphone access the first time.</span>
        </div>
      </form>
    )
  }

  // ---------- summary ----------
  if (phase === 'summary') {
    const scored = rounds.filter((r) => r.score != null)
    const avg = scored.length ? scored.reduce((a, r) => a + r.score, 0) / scored.length : null
    const weak = scored.filter((r) => r.q.id && r.score <= 2).length
    return (
      <div className="summary">
        <h2>{avg === null ? 'No answers graded.' : `Average: ${avg.toFixed(1)} / 5`}</h2>
        <p className="muted">
          {scored.length} of {rounds.length} answered
          {weak > 0 && `. ${weak} added to the revisit list`}.
        </p>
        <table className="plain-table">
          <thead>
            <tr>
              <th>Question</th>
              <th className="num">Time</th>
              <th className="num">Score</th>
            </tr>
          </thead>
          <tbody>
            {rounds.map((r, i) => (
              <tr key={i}>
                <td>
                  <InlineText text={r.q.question} />
                  <div className="muted small">{sectionMap[r.q.section]?.name}</div>
                </td>
                <td className="num muted">{r.stats ? fmt(r.stats.seconds) : '–'}</td>
                <td className="num">{r.score == null ? <span className="muted">skipped</span> : <Dots score={r.score} />}</td>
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

  // ---------- live ----------
  const last = cur + 1 >= plan.length
  return (
    <div className="voice">
      <div className="fc-meta">
        <span>
          Question {Math.min(cur + 1, plan.length)} of {plan.length}
          {round && ` · ${sectionMap[round.q.section]?.name}`}
        </span>
        <button className="link-btn" onClick={end}>
          end interview
        </button>
      </div>
      <div className="fc-bar">
        <i style={{ width: `${(cur / Math.max(1, plan.length)) * 100}%` }} />
      </div>

      {!round || (loading && step !== 'done') ? (
        <div className="voice-card">
          {error ? (
            <p className="chat-error">
              {error}{' '}
              {resume?.text ? (
                <button className="link-btn" onClick={() => generate(plan[0], [])}>
                  try again
                </button>
              ) : (
                <button className="link-btn" onClick={() => { setError(null); setPhase('setup') }}>
                  back to setup
                </button>
              )}
            </p>
          ) : (
            <p className="muted">The interviewer is picking a question…</p>
          )}
        </div>
      ) : (
        <>
          <div className="voice-card">
            <div className="voice-who">
              <span className={`speaker ${step === 'asking' ? 'talking' : ''}`} />
              <span>{step === 'asking' ? 'Interviewer is asking…' : 'Interviewer'}</span>
              <span className="voice-tools">
                <button className="link-btn" onClick={() => ask(round.q)} disabled={rec.recording}>
                  replay question
                </button>
                <button className="link-btn" onClick={() => setShowText((s) => !s)}>
                  {showText ? 'hide text' : 'show text'}
                </button>
              </span>
            </div>
            {(showText || !canSpeak) && (
              <div className="voice-question">
                <p>
                  <strong>
                    <InlineText text={round.q.question} />
                  </strong>
                </p>
                {round.q.prompt && <Markdown>{round.q.prompt}</Markdown>}
              </div>
            )}
          </div>

          <div className="voice-card answer">
            <div className="voice-who">
              <span className={`rec-dot ${rec.recording ? 'on' : ''}`} />
              <span>
                {rec.recording ? `Recording · ${fmt(rec.seconds)}` : 'Your answer'}
              </span>
            </div>

            {rec.error && <p className="chat-error">{rec.error}</p>}

            {(step === 'ready' || step === 'asking') && !rec.recording && (
              <div className="voice-actions">
                <button
                  className="btn primary big"
                  onClick={() => {
                    stopSpeaking()
                    setStep('recording')
                    rec.start()
                  }}
                >
                  ● Start answering
                </button>
                <span className="muted small">Take a second to think first. Up to 3 minutes.</span>
              </div>
            )}

            {rec.recording && (
              <>
                <p className="live-transcript">
                  {rec.transcript} <span className="muted">{rec.interim}</span>
                  {!rec.transcript && !rec.interim && <span className="muted">Listening…</span>}
                </p>
                {rec.transcribeError && <p className="muted small">{rec.transcribeError}</p>}
                <div className="voice-actions">
                  <button
                    className="btn primary"
                    onClick={() => {
                      rec.stop()
                      setStep('review')
                    }}
                  >
                    ■ Stop
                  </button>
                </div>
              </>
            )}

            {(step === 'review' || step === 'evaluating') && !rec.recording && (
              <>
                {rec.audioUrl && <audio controls src={rec.audioUrl} className="playback" />}
                <label className="muted small" htmlFor="vt">
                  Transcript. Fix any words it misheard before sending.
                </label>
                {rec.transcribeError && <p className="muted small">{rec.transcribeError}</p>}
                <textarea
                  id="vt"
                  className="resume-text"
                  rows={6}
                  value={rec.transcript}
                  onChange={(e) => rec.setTranscript(e.target.value)}
                  placeholder="Type what you said if the transcript is empty…"
                />
                {error && <p className="chat-error">{error}</p>}
                <div className="voice-actions">
                  <button className="btn primary" onClick={evaluate} disabled={step === 'evaluating' || rec.transcript.trim().length < 3}>
                    {step === 'evaluating' ? 'Evaluating…' : 'Send for evaluation'}
                  </button>
                  <button
                    className="link-btn"
                    disabled={step === 'evaluating'}
                    onClick={() => {
                      rec.reset()
                      setStep('ready')
                    }}
                  >
                    record again
                  </button>
                </div>
              </>
            )}

            {step === 'done' && (
              <>
                <p className="user-text answered">{round.transcript}</p>
                {rec.audioUrl && <audio controls src={rec.audioUrl} className="playback" />}
              </>
            )}
          </div>

          {step === 'done' && (
            <div className="voice-card feedback">
              <div className="feedback-head">
                <h3>Feedback</h3>
                {round.score != null && (
                  <span className="feedback-score">
                    <Dots score={round.score} /> <strong>{round.score}/5</strong>
                  </span>
                )}
              </div>
              {round.stats && (
                <p className="muted small">
                  {fmt(round.stats.seconds)} · {round.stats.words} words
                  {round.stats.wpm && ` · ${round.stats.wpm} words/min`}
                  {` · ${round.stats.fillers} filler word${round.stats.fillers === 1 ? '' : 's'} picked up`}
                </p>
              )}
              <Markdown>{round.feedback}</Markdown>
              {error && <p className="chat-error">{error}</p>}
              <div className="voice-actions">
                <button className="btn primary" onClick={next} disabled={loading}>
                  {loading ? 'Getting the next question…' : last ? 'Finish' : 'Next question'}
                </button>
              </div>
            </div>
          )}

          {step !== 'done' && !rec.recording && (
            <p className="hint">
              <button className="link-btn" onClick={next} disabled={loading}>
                {last ? 'skip and finish' : 'skip this question'}
              </button>
            </p>
          )}
        </>
      )}
    </div>
  )
}
