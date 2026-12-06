import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { useAccount } from '../lib/account.jsx'

const RESEND_WAIT = 60

export default function Login() {
  const { accounts, user, loading, login, register, verify, resend } = useAccount()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [mode, setMode] = useState(params.get('mode') === 'signup' ? 'signup' : 'signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [pending, setPending] = useState(null) // { email, devCode } while waiting for the code
  const next = params.get('next') || '/progress'

  if (loading || accounts === null) return <div className="page narrow"><p className="muted">Loading…</p></div>
  if (user) return <Navigate to={next} replace />
  if (!accounts) {
    return (
      <div className="page narrow">
        <h1>Accounts are off</h1>
        <p className="lede">
          This copy of Reviso has no database connected, so sign-in is switched off. Everything still works and is saved in this browser.
        </p>
        <p className="muted small">To turn accounts on, set MONGODB_URI and JWT_SECRET on the server (see the README).</p>
      </div>
    )
  }

  if (pending) {
    return (
      <CodeStep
        pending={pending}
        onVerify={async (code) => {
          await verify(pending.email, code)
          navigate(next, { replace: true })
        }}
        onResend={async () => {
          const r = await resend(pending.email)
          setPending((p) => ({ ...p, devCode: r.devCode || null }))
        }}
        onBack={() => {
          setPending(null)
          setError(null)
        }}
      />
    )
  }

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const r = mode === 'signup' ? await register(name, email, password) : await login(email, password)
      if (r.needsVerification) setPending({ email: r.email, devCode: r.devCode || null, fresh: Boolean(r.devCode) || mode === 'signup' })
      else navigate(next, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page narrow auth-page">
      <h1>{mode === 'signup' ? 'Create an account' : 'Sign in'}</h1>
      <p className="lede">
        An account keeps your progress, resume and interview history on every device, and unlocks daily review and shareable reports.
      </p>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={mode === 'signin'} className={mode === 'signin' ? 'on' : ''} onClick={() => { setMode('signin'); setError(null) }}>
          Sign in
        </button>
        <button role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'on' : ''} onClick={() => { setMode('signup'); setError(null) }}>
          Create account
        </button>
      </div>
      <form className="acct-form" onSubmit={submit}>
        {mode === 'signup' && (
          <label className="field">
            <span>Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} />
          </label>
        )}
        <label className="field">
          <span>Email</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>
        <label className="field">
          <span>Password</span>
          <input
            type="password"
            required
            minLength={mode === 'signup' ? 8 : 1}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
          />
          {mode === 'signup' && <small className="muted">At least 8 characters. We'll email you a code to confirm the address.</small>}
        </label>
        {error && <p className="error">{error}</p>}
        <div className="btn-row">
          <button className="btn primary" disabled={busy}>
            {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
          </button>
          <Link to="/">Keep using it without an account</Link>
        </div>
        <p className="muted small">Progress already saved in this browser is added to your account when you sign in.</p>
      </form>
    </div>
  )
}

// Second step: the 6-digit code from the email.
function CodeStep({ pending, onVerify, onResend, onBack }) {
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [note, setNote] = useState(null)
  const [wait, setWait] = useState(pending.fresh ? RESEND_WAIT : 0)
  const input = useRef(null)

  useEffect(() => input.current?.focus(), [])
  useEffect(() => {
    if (wait <= 0) return
    const t = setTimeout(() => setWait((w) => w - 1), 1000)
    return () => clearTimeout(t)
  }, [wait])

  const submit = async (value) => {
    if (busy) return
    setBusy(true)
    setError(null)
    setNote(null)
    try {
      await onVerify(value)
    } catch (e) {
      setError(e.message)
      setCode('')
      input.current?.focus()
    } finally {
      setBusy(false)
    }
  }

  const again = async () => {
    setError(null)
    setNote(null)
    try {
      await onResend()
      setNote('A new code is on its way. The old one no longer works.')
      setWait(RESEND_WAIT)
      setCode('')
      input.current?.focus()
    } catch (e) {
      setError(e.message)
      if (e.data?.retryAfter) setWait(e.data.retryAfter)
    }
  }

  return (
    <div className="page narrow auth-page">
      <h1>Check your email</h1>
      <p className="lede">
        We sent a 6-digit code to <strong>{pending.email}</strong>. Enter it below to confirm it's you. It expires in 10 minutes.
      </p>
      {pending.devCode && (
        <p className="dev-note small">
          Development mode, email isn't set up yet: your code is <strong>{pending.devCode}</strong> (it's also printed in the terminal).
        </p>
      )}
      <form
        className="acct-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (code.length === 6) submit(code)
        }}
      >
        <label className="field">
          <span>Verification code</span>
          <input
            ref={input}
            className="otp-input"
            value={code}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, '').slice(0, 6)
              setCode(v)
              if (v.length === 6) submit(v) // pasting or typing the last digit submits
            }}
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d{6}"
            maxLength={6}
            placeholder="000000"
            aria-label="6-digit code"
          />
        </label>
        {error && <p className="error">{error}</p>}
        {note && <p className="ok small">{note}</p>}
        <div className="btn-row">
          <button className="btn primary" disabled={busy || code.length !== 6}>
            {busy ? 'Checking…' : 'Verify'}
          </button>
          <button type="button" className="link-btn" onClick={again} disabled={wait > 0}>
            {wait > 0 ? `Send a new code in ${wait}s` : 'Send a new code'}
          </button>
        </div>
        <p className="muted small">
          Not there? Check spam, or{' '}
          <button type="button" className="link-btn" onClick={onBack}>
            use a different email
          </button>
          .
        </p>
      </form>
    </div>
  )
}
