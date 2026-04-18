import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page">
      <h2>404 - Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="button-link solid">
        Go Home
      </Link>
    </section>
  )
}

export default NotFoundPage
