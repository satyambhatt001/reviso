import { Link, useLocation } from 'react-router-dom'
import { useAccount } from '../lib/account.jsx'

// Placeholder for pages that need an account.
export default function NeedAccount({ what }) {
  const { accounts, loading } = useAccount()
  const loc = useLocation()
  if (loading || accounts === null) return <div className="page narrow"><p className="muted">Loading…</p></div>
  return (
    <div className="page narrow">
      <h1>Sign in to see {what}</h1>
      {accounts ? (
        <>
          <p className="lede">This part keeps data on the server, so it needs an account. It's free and takes a few seconds.</p>
          <div className="btn-row">
            <Link className="btn primary" to={`/login?next=${encodeURIComponent(loc.pathname)}`}>Sign in</Link>
            <Link to={`/login?mode=signup&next=${encodeURIComponent(loc.pathname)}`}>Create an account</Link>
          </div>
        </>
      ) : (
        <p className="lede">Accounts aren't set up on this server (no database connected), so this page is unavailable.</p>
      )}
    </div>
  )
}
