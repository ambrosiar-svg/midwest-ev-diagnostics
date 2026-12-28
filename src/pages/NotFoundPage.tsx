import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="rounded-2xl border border-line bg-white p-6">
      <h1 className="text-2xl font-semibold text-ink">Page not in this directory</h1>
      <p className="mt-2 text-sm text-muted">
        This directory includes the overview, methodology, and four metro pages
        only.
      </p>
      <Link to="/" className="mt-4 inline-block text-sm font-semibold text-teal">
        Back to directory
      </Link>
    </div>
  )
}
