import { useEffect, useRef, useState } from 'react'
import Markdown from './Markdown.jsx'

// A plain transcript-style chat. messages: [{ role: 'user' | 'assistant', content, score? }]
export default function ChatThread({
  messages,
  onSend,
  loading,
  error,
  onRetry,
  suggestions = [],
  placeholder = 'Type here…',
  disabled,
  emptyState,
  footer,
  assistantName = 'AI',
  compact,
}) {
  const [text, setText] = useState('')
  const endRef = useRef(null)
  const taRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages.length, loading, error])

  useEffect(() => {
    const ta = taRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px'
  }, [text])

  const send = (t = text) => {
    const v = t.trim()
    if (!v || loading || disabled) return
    onSend(v)
    setText('')
  }

  return (
    <div className={`chat ${compact ? 'compact' : ''}`}>
      <div className="chat-log">
        {messages.length === 0 && emptyState}
        {messages.map((m, i) => (
          <div key={i} className={`turn ${m.role}`}>
            <div className="turn-who">{m.role === 'user' ? 'You' : m.name || assistantName}</div>
            <div className="turn-body">
              {m.score != null && (
                <p className={`turn-score ${m.score >= 8 ? 'hi' : m.score >= 5 ? 'mid' : 'lo'}`}>Score: {m.score}/10</p>
              )}
              {m.role === 'assistant' ? <Markdown>{m.content}</Markdown> : <p className="user-text">{m.content}</p>}
            </div>
          </div>
        ))}
        {loading && (
          <div className="turn assistant">
            <div className="turn-who">{assistantName}</div>
            <div className="turn-body thinking">thinking</div>
          </div>
        )}
        {error && (
          <p className="chat-error">
            {error}{' '}
            {onRetry && (
              <button className="link-btn" onClick={onRetry}>
                try again
              </button>
            )}
          </p>
        )}
        <div ref={endRef} />
      </div>

      {suggestions.length > 0 && !loading && (
        <div className="suggestions">
          <span className="muted small">Try:</span>
          {suggestions.map((s) => (
            <button key={s} className="suggestion" onClick={() => send(s)} disabled={disabled}>
              {s}
            </button>
          ))}
        </div>
      )}

      {footer}

      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
      >
        <textarea
          ref={taRef}
          rows={2}
          value={text}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            e.stopPropagation()
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              send()
            }
          }}
          placeholder={placeholder}
        />
        <button className="btn primary" disabled={!text.trim() || loading || disabled}>
          Send
        </button>
      </form>
    </div>
  )
}
