import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page narrow">
      <h1>Page not found</h1>
      <p className="lede">There's nothing at this address.</p>
      <Link to="/">← Back to sections</Link>
    </div>
  )
}
