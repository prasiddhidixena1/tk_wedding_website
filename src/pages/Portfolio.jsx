import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import MasonryGallery from '../components/MasonryGallery'
import { useDocumentMeta, useReveal } from '../hooks/useUI'

export default function Portfolio() {
  const { content, ready } = useContent()
  const [params, setParams] = useSearchParams()
  const categories = content?.categories || []
  const portfolio = content?.portfolio || []
  const pageCopy = content?.pageCopy?.portfolio
  const site = content?.site

  const tabs = useMemo(
    () => [{ id: 'all', label: 'All' }, ...categories.map((c) => ({ id: c.id, label: c.label }))],
    [categories]
  )

  const initial = params.get('cat') || 'all'
  const [filter, setFilter] = useState(
    tabs.some((t) => t.id === initial) ? initial : 'all'
  )
  const revealRef = useReveal([ready, filter])

  useDocumentMeta(
    site?.meta?.portfolio?.title || 'Portfolio',
    site?.meta?.portfolio?.description || ''
  )

  useEffect(() => {
    const cat = params.get('cat')
    if (cat && tabs.some((t) => t.id === cat)) setFilter(cat)
  }, [params, tabs])

  const count = useMemo(() => {
    if (filter === 'all') return portfolio.length
    return portfolio.filter((p) => p.category === filter).length
  }, [filter, portfolio])

  const select = (id) => {
    setFilter(id)
    if (id === 'all') setParams({})
    else setParams({ cat: id })
  }

  if (!ready || !content) {
    return <div ref={revealRef} className="section" style={{ minHeight: '40vh' }} />
  }

  return (
    <div ref={revealRef}>
      <header className="page-hero">
        <div className="container reveal">
          <span className="section-label">{pageCopy.label}</span>
          <h1>{pageCopy.title}</h1>
          <p>{pageCopy.description}</p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container-wide">
          <div className="filter-tabs reveal" role="tablist" aria-label="Portfolio filters">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={filter === t.id}
                className={filter === t.id ? 'active' : ''}
                onClick={() => select(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p
            className="reveal"
            style={{
              textAlign: 'center',
              color: 'var(--muted)',
              marginBottom: '1.5rem',
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
            }}
          >
            {count} images
          </p>
          <MasonryGallery items={portfolio} filter={filter} />
        </div>
      </section>
    </div>
  )
}
