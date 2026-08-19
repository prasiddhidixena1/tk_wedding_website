import { useState } from 'react'
import { useContent } from '../context/ContentContext'
import Lightbox from '../components/Lightbox'
import { useDocumentMeta, useReveal } from '../hooks/useUI'

export default function Films() {
  const { content, ready } = useContent()
  const [active, setActive] = useState(null)
  const revealRef = useReveal([ready])

  const site = content?.site
  const films = content?.films || []
  const pageCopy = content?.pageCopy?.films

  useDocumentMeta(
    site?.meta?.films?.title || 'Films',
    site?.meta?.films?.description || ''
  )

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
          <div className="films-grid">
            {films.map((f, i) => (
              <button
                key={f.id}
                type="button"
                className={`film-card reveal reveal-delay-${(i % 3) + 1}`}
                onClick={() => setActive(i)}
              >
                <img src={f.thumb} alt={f.title} loading="lazy" />
                <div className="film-play" aria-hidden="true">
                  <i />
                </div>
                <div className="film-meta">
                  <small>
                    {f.type} · {f.duration}
                  </small>
                  <strong>{f.title}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <Lightbox
          items={films}
          index={active}
          mode="video"
          onClose={() => setActive(null)}
          onPrev={() => setActive((i) => (i - 1 + films.length) % films.length)}
          onNext={() => setActive((i) => (i + 1) % films.length)}
        />
      )}
    </div>
  )
}
