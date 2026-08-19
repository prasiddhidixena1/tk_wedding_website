import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import { useDocumentMeta, useReveal } from '../hooks/useUI'

function fillIntro(template, site) {
  return String(template || '')
    .replaceAll('{locations}', site.locations)
    .replaceAll('{name}', site.name)
    .replaceAll('{photographer}', site.photographer)
}

export default function Home() {
  const { content, ready, featuredHighlights } = useContent()
  const revealRef = useReveal([ready])
  const [tIndex, setTIndex] = useState(0)
  const [useVideo, setUseVideo] = useState(true)

  const site = content?.site
  const home = content?.home
  const testimonials = content?.testimonials || []

  useDocumentMeta(
    site?.meta?.home?.title || 'TK Wedding Stories',
    site?.meta?.home?.description || ''
  )

  useEffect(() => {
    if (!testimonials.length) return undefined
    const id = setInterval(
      () => setTIndex((i) => (i + 1) % testimonials.length),
      5500
    )
    return () => clearInterval(id)
  }, [testimonials.length])

  if (!ready || !content || !site || !home) {
    return <div ref={revealRef} className="section" style={{ minHeight: '40vh' }} />
  }

  const {
    heroMedia,
    stories,
    categories,
    press,
    instagramPosts,
  } = content

  const t = testimonials[tIndex % testimonials.length]
  const ctaImage =
    home.ctaImage ||
    featuredHighlights[4]?.src ||
    featuredHighlights[0]?.src ||
    heroMedia.image
  const showVideo = useVideo && !!heroMedia.video

  return (
    <div ref={revealRef}>
      <section className="hero grain" aria-label="Hero">
        <div className="hero-media">
          {showVideo ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={heroMedia.image}
              onError={() => setUseVideo(false)}
            >
              <source src={heroMedia.video} type="video/mp4" />
            </video>
          ) : (
            <img
              src={heroMedia.image}
              srcSet={
                heroMedia.imageMobile
                  ? `${heroMedia.imageMobile} 900w, ${heroMedia.image} 2400w`
                  : undefined
              }
              sizes="100vw"
              alt={`${site.name} cinematic wedding photography`}
              fetchPriority="high"
            />
          )}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-brand">{site.name}</h1>
          <p className="hero-tagline">{site.tagline}</p>
          <Link to="/contact" className="btn btn-light">
            Inquire now
          </Link>
          <a href="#intro" className="scroll-cue">
            Scroll to explore
          </a>
        </div>
      </section>

      <section id="intro" className="section">
        <div className="container intro-block">
          <div className="reveal">
            <span className="section-label">{home.introLabel}</span>
            <h2 className="section-title">{home.introTitle}</h2>
          </div>
          <p className="reveal reveal-delay-1">{fillIntro(home.introText, site)}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container-wide">
          <div className="reveal" style={{ marginBottom: '2rem' }}>
            <span className="section-label">Curated</span>
            <h2 className="section-title">Featured frames</h2>
          </div>
          <div className="highlight-grid reveal">
            {featuredHighlights.map((img) => (
              <Link
                key={img.id}
                to="/portfolio"
                className="tile"
                aria-label={img.alt}
              >
                <img
                  src={img.src}
                  srcSet={img.srcSet}
                  sizes="(max-width: 600px) 100vw, 40vw"
                  alt={img.alt}
                  loading="lazy"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className="reveal">
            <span className="section-label">{home.storiesLabel}</span>
            <h2 className="section-title">{home.storiesTitle}</h2>
            <p className="section-lead">{home.storiesLead}</p>
          </div>
          <div className="stories-grid">
            {stories.map((s, i) => (
              <Link
                key={s.slug}
                to={`/stories/${s.slug}`}
                className={`story-card reveal reveal-delay-${(i % 3) + 1}`}
              >
                <img src={s.cover} alt={`${s.couple} wedding`} loading="lazy" />
                <div className="story-card-body">
                  <p className="story-card-tag">
                    {s.locationTag} · {s.date}
                  </p>
                  <h3>{s.couple}</h3>
                  <p>{s.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="reveal">
            <span className="section-label">{home.categoriesLabel}</span>
            <h2 className="section-title">{home.categoriesTitle}</h2>
          </div>
          <div className="category-grid">
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/portfolio?cat=${c.id}`}
                className="category-card reveal"
              >
                <img src={c.cover} alt={c.label} loading="lazy" />
                <span>{c.label}</span>
              </Link>
            ))}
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

      {t && (
        <section className="section">
          <div className="container">
            <div className="reveal" style={{ textAlign: 'center' }}>
              <span className="section-label">{home.testimonialsLabel}</span>
              <h2
                className="section-title"
                style={{ maxWidth: 'none', margin: '0 auto' }}
              >
                {home.testimonialsTitle}
              </h2>
            </div>
            <div className="testimonial-slider reveal">
              <blockquote className="testimonial-quote">“{t.quote}”</blockquote>
              <p className="testimonial-author">
                {t.couple} — {t.location}
              </p>
              <div className="testimonial-nav" role="tablist" aria-label="Testimonials">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={i === tIndex ? 'active' : ''}
                    aria-label={`Show testimonial ${i + 1}`}
                    onClick={() => setTIndex(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-wide">
          <div
            className="reveal"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'end',
              gap: '1rem',
            }}
          >
            <div>
              <span className="section-label">{home.igLabel}</span>
              <h2 className="section-title">@{site.handle.replace('@', '')}</h2>
            </div>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              Follow on Instagram
            </a>
          </div>
          <div className="ig-strip reveal">
            {instagramPosts.map((p) => (
              <a key={p.id} href={p.href} target="_blank" rel="noreferrer">
                <img src={p.src} alt={p.alt} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band grain">
        <img src={ctaImage} alt="" aria-hidden="true" loading="lazy" />
        <div className="cta-band-inner reveal">
          <h2>{home.ctaTitle}</h2>
          <p>{home.ctaText}</p>
          <Link to="/contact" className="btn btn-light">
            {home.ctaButton}
          </Link>
        </div>
      </section>
    </div>
  )
}
