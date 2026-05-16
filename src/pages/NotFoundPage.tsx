import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import '../App.css'

export function NotFoundPage() {
  return (
    <main className="app-shell">
      <Header />
      <section className="not-found-section" aria-labelledby="not-found-heading">
        <h2 id="not-found-heading">404 — Page not found</h2>
        <p>
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link className="not-found-section__home-link" to="/">
          Back to product search
        </Link>
      </section>
    </main>
  )
}
