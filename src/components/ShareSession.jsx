import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api.js'
import { useAccount } from '../lib/account.jsx'

// Shown under an interview summary: saved-to-account note and a "share this report" link.
export default function ShareSession({ sessionId, saved, beforeShare }) {
  const { accounts, user } = useAccount()
  const [link, setLink] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [opts, setOpts] = useState({ showName: true, includeAnswers: true })
  const [copied, setCopied] = useState(false)

  if (!accounts) return null
  if (!user) {
    return (
      <p className="muted small share-note">
        <Link to="/login">Sign in</Link> to keep a history of your interviews and share reports.
      </p>
    )
  }
  if (!saved) return null

  const create = async () => {
    setBusy(true)
    setError(null)
    try {
      await beforeShare?.() // the last answer may still be saving
      const { share } = await api.post('/shares', { sessionId, ...opts })
      setLink(`${location.origin}/r/${share.id}`)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* the link is selectable anyway */
    }
  }

  return (
    <div className="share-box">
      <p className="small">
        Saved to your <Link to="/progress">progress</Link>.
      </p>
      {link ? (
        <div className="share-link">
          <input readOnly value={link} onFocus={(e) => e.target.select()} aria-label="Share link" />
          <button className="btn" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
          <a className="btn" href={link} target="_blank" rel="noreferrer">Open</a>
        </div>
      ) : (
        <div className="share-make">
          <label className="check">
            <input type="checkbox" checked={opts.showName} onChange={(e) => setOpts({ ...opts, showName: e.target.checked })} /> Show my name
          </label>
          <label className="check">
            <input type="checkbox" checked={opts.includeAnswers} onChange={(e) => setOpts({ ...opts, includeAnswers: e.target.checked })} /> Include my answers
          </label>
          <button className="btn" onClick={create} disabled={busy}>
            {busy ? 'Creating link…' : 'Share this report'}
          </button>
        </div>
      )}
      {error && <p className="error small">{error}</p>}
    </div>
  )
}
