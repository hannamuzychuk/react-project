import { Header } from '../components/Header'
import '../App.css'

const RS_REACT_COURSE_URL = 'https://rs.school/react/'

export function AboutPage() {
  return (
    <main className="app-shell">
      <Header />
      <section className="about-section" aria-labelledby="about-heading">
        <h2 id="about-heading">About</h2>
        <p>
          Beauty Product Finder is a small SPA that explores searching public
          makeup product data via a lightweight React interface.
        </p>
        <p>
          Author: Hanna — coursework for Rolling Scopes School (RS&nbsp;School).
        </p>
        <p>
          <a href={RS_REACT_COURSE_URL} target="_blank" rel="noreferrer">
            RS School React course
          </a>
        </p>
      </section>
    </main>
  )
}
