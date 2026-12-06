import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import ChatThread from './ChatThread.jsx'
import AISetup from './AISetup.jsx'
import InlineText from './InlineText.jsx'
import { askAI, useAIStatus, getAccessCode } from '../lib/ai.js'
import { sectionMap, fullQuestion } from '../lib/data.js'

const Ctx = createContext({ openAI: () => {} })
export const useAIDrawer = () => useContext(Ctx)

const SUGGESTIONS = ['Explain it more simply', 'Give me a real-world analogy', 'What follow-ups might they ask?', 'Show a short code example', 'Quiz me on this']

export function AIDrawerProvider({ children }) {
  const [q, setQ] = useState(null)
  const openAI = useCallback((question) => setQ(question), [])
  return (
    <Ctx.Provider value={{ openAI }}>
      {children}
      {q && <AIDrawer key={q.id} q={q} onClose={() => setQ(null)} />}
    </Ctx.Provider>
  )
}

function AIDrawer({ q, onClose }) {
  const [status, refresh] = useAIStatus()
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [needsCode, setNeedsCode] = useState(false)
  const sec = sectionMap[q.section]

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const send = async (text) => {
    const history = messages
    const next = [...history, { role: 'user', content: text }]
    setMessages(next)
    setLoading(true)
    setError(null)
    try {
      const reply = await askAI({
        mode: 'explain',
        context: { section: sec?.full, question: fullQuestion(q), reference: q.answer },
        messages: next.map(({ role, content }) => ({ role, content })),
      })
      setMessages([...next, { role: 'assistant', content: reply }])
    } catch (e) {
      if (e.needsCode) setNeedsCode(true)
      setError(e.message)
      setMessages(history)
    } finally {
      setLoading(false)
    }
  }

  const codeNeeded = needsCode || (status?.enabled && status?.needsCode && !getAccessCode())

  return (
    <div className="drawer-scrim" onMouseDown={onClose}>
      <aside className="drawer" onMouseDown={(e) => e.stopPropagation()} aria-label="Ask the AI">
        <header className="drawer-head">
          <div>
            <p className="muted small">Asking about · {sec?.name}</p>
            <h3>
              <InlineText text={q.question} />
            </h3>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </header>
        {status === null ? (
          <p className="muted">Connecting…</p>
        ) : !status.enabled || codeNeeded ? (
          <AISetup
            status={status}
            needsCode={codeNeeded}
            onReady={() => {
              setNeedsCode(false)
              setError(null)
              refresh()
            }}
          />
        ) : (
          <ChatThread
            compact
            messages={messages}
            onSend={send}
            loading={loading}
            error={error}
            suggestions={messages.length ? [] : SUGGESTIONS}
            placeholder="What's confusing about it?"
            emptyState={<p className="muted small">The AI can see this question and your notes for it.</p>}
          />
        )}
      </aside>
    </div>
  )
}
