import { useState } from 'react'
import { getAccessCode, setAccessCode } from '../lib/ai.js'

// Shown when the AI isn't set up on the server, or when it needs an access code.
export default function AISetup({ status, needsCode, onReady }) {
  const [code, setCode] = useState(getAccessCode())

  if (needsCode) {
    return (
      <form
        className="setup-note"
        onSubmit={(e) => {
          e.preventDefault()
          setAccessCode(code.trim())
          onReady?.()
        }}
      >
        <h3>Access code needed</h3>
        <p>The AI on this site is locked so strangers don't use up the API quota. Enter the code to use it.</p>
        <div className="inline-form">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Access code" autoFocus />
          <button className="btn primary">Unlock</button>
        </div>
      </form>
    )
  }

  return (
    <div className="setup-note">
      <h3>The AI isn't connected yet</h3>
      <p>{status?.offline ? "Couldn't reach /api/chat." : 'It needs an API key on the server. Gemini has a free tier, so this costs nothing.'}</p>
      <ol>
        <li>
          Get a key at{' '}
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
            aistudio.google.com/apikey
          </a>
          .
        </li>
        <li>
          On Vercel: Settings → Environment Variables → add <code>GEMINI_API_KEY</code>, then redeploy.
        </li>
        <li>
          Locally: put it in <code>.env</code> (see <code>.env.example</code>) and restart <code>npm run dev</code>.
        </li>
      </ol>
      <button className="btn sm" onClick={() => onReady?.()}>
        Check again
      </button>
    </div>
  )
}
