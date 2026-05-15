import { Link } from 'react-router-dom'

export function NotFoundPlaceholder() {
  return (
    <main className="app-shell">
      <p>Page not found (placeholder)</p>
      <Link to="/">Back to home</Link>
    </main>
  )
}
