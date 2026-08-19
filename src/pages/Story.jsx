import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import Lightbox from '../components/Lightbox'
import { useDocumentMeta, useReveal } from '../hooks/useUI'
import NotFound from './NotFound'

export default function Story() {
  const { content, ready } = useContent()
  const { slug } = useParams()
  const stories = content?.stories || []
  const site = content?.site

  const story = useMemo(
    () => stories.find((s) => s.slug === slug),
    [stories, slug]
  )
  const [active, setActive] = useState(null)
  const revealRef = useReveal([ready, slug])

  useDocumentMeta(
    story && site
      ? `${story.couple} | ${site.name}`
      : site
        ? `Story | ${site.name}`
        : 'Story',
    story
      ? `${story.couple} — ${story.locationTag}. ${story.excerpt}`
      : site?.meta?.home?.description || ''
  )

  if (!ready || !content) {
    return <div ref={revealRef} className="section" style={{ minHeight: '40vh' }} />
  }

  if (!story) return <NotFound />

  const galleryItems = (story.gallery || []).map((src, i) => ({
    id: i,
    src,
    alt: `${story.couple} — photo ${i + 1}`,
  }))

  return (
    <div ref={revealRef}>
      <section className="story-hero grain">
        <img src={story.hero} alt={`${story.couple} wedding hero`} />
        <div className="story-hero-overlay" />
        <div className="story-hero-content">
          <span className="section-label" style={{ color: 'var(--gold-soft)' }}>
            {story.locationTag}
          </span>
          <h1>{story.couple}</h1>
          <p style={{ color: 'rgba(247,244,239,0.75)', letterSpacing: '0.12em' }}>
            {story.location} · {story.date}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="story-narrative reveal">{story.narrative}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container-wide">
          <div className="story-gallery reveal">
            {galleryItems.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(i)}
                aria-label={item.alt}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </button>
            ))}
          </div>

          <div
            className="reveal"
            style={{
              textAlign: 'center',
              marginTop: '3.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              justifyContent: 'center',
            }}
          >
            <Link to="/portfolio" className="btn btn-ghost">
              View portfolio
            </Link>
            <Link to="/contact" className="btn btn-primary">
              Book your date
            </Link>
          </div>
        </div>
      </section>

      {active !== null && (
        <Lightbox
          items={galleryItems}
          index={active}
          onClose={() => setActive(null)}
          onPrev={() =>
            setActive((i) => (i - 1 + galleryItems.length) % galleryItems.length)
          }
          onNext={() => setActive((i) => (i + 1) % galleryItems.length)}
        />
      )}
    </div>
  )
}
