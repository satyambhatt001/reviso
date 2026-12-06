import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAccount } from '../lib/account.jsx'

export default function AccountMenu() {
  const { accounts, user, loading, logout, syncError } = useAccount()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()
  const loc = useLocation()

  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    if (!open) return
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  if (!accounts || loading) return null
  if (!user) {
    return (
      <Link className="signin-link" to={`/login?next=${encodeURIComponent(loc.pathname)}`}>
        Sign in
      </Link>
    )
  }

  const label = user.name || user.email.split('@')[0]
  return (
    <div className="account" ref={ref}>
      <button className="account-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu">
        <span className="avatar" aria-hidden>{label[0].toUpperCase()}</span>
        {syncError && <span className="sync-dot" title={`Not synced: ${syncError}`} />}
      </button>
      {open && (
        <div className="account-menu" role="menu">
          <div className="account-who">
            <strong>{label}</strong>
            <span className="muted small">{user.email}</span>
            {syncError && <span className="error small">Not synced: {syncError}</span>}
          </div>
          <Link role="menuitem" to="/progress">Progress</Link>
          <Link role="menuitem" to="/review">Today's revision</Link>
          <Link role="menuitem" to="/my-sections">My sections</Link>
          <Link role="menuitem" to="/mine">My questions</Link>
          <button
            role="menuitem"
            onClick={async () => {
              await logout()
              navigate('/')
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
