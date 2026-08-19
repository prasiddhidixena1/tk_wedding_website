import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../hooks/useUI'
import { useContent } from '../context/ContentContext'

export default function NotFound() {
  const { content } = useContent()
  const site = content?.site
  const name = site?.name || 'TK Wedding Stories'

  useDocumentMeta(
    `Page not found | ${name}`,
    site?.meta?.home?.description || ''
  )

  return (
    <div className="not-found">
      <div>
        <h1>404</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
          This page wandered off the album.
        </p>
        <Link to="/" className="btn btn-primary">
          Back home
        </Link>
      </div>
    </div>
  )
}
