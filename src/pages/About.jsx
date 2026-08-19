import { Link } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import { useDocumentMeta, useReveal } from '../hooks/useUI'

export default function About() {
  const { content, ready } = useContent()
  const revealRef = useReveal([ready])

  const site = content?.site
  const about = content?.about
  const press = content?.press || []
  const pageCopy = content?.pageCopy?.about

  useDocumentMeta(
    site?.meta?.about?.title || 'About',
    site?.meta?.about?.description || ''
  )

  if (!ready || !content || !site || !about) {
    return <div ref={revealRef} className="section" style={{ minHeight: '40vh' }} />
  }

  return (
    <div ref={revealRef}>
      <header className="page-hero">
        <div className="container reveal">
          <span className="section-label">{pageCopy.label}</span>
          <h1>{pageCopy.title || `About ${site.photographer}`}</h1>
          <p>
            Based in {site.locations} · {site.handle}
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container about-grid">
          <div className="about-portrait reveal">
            <img
              src={about.portrait}
              alt={`${site.photographerFull}, wedding photographer`}
              loading="eager"
            />
          </div>
          <div className="about-copy reveal reveal-delay-1">
            <h2>{site.photographerFull}</h2>
            <p>{about.bio}</p>
            <p>{about.philosophy}</p>
            <ul className="achievements">
              {about.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <div
              style={{
                marginTop: '2rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
              }}
            >
              <Link to="/contact" className="btn btn-primary">
                Work with us
              </Link>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="press-strip">
        <div className="container press-grid reveal">
          {press.map((p) => (
            <div key={p.label}>
              <strong>{p.value}</strong>
              <span>{p.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
