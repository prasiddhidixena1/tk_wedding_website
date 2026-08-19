import { useState } from 'react'
import { useContent } from '../context/ContentContext'
import { useDocumentMeta, useReveal } from '../hooks/useUI'

const empty = {
  name: '',
  email: '',
  phone: '',
  weddingDate: '',
  message: '',
}

export default function Contact() {
  const { content, ready } = useContent()
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(false)
  const revealRef = useReveal([ready])

  const site = content?.site
  const pageCopy = content?.pageCopy?.contact

  useDocumentMeta(
    site?.meta?.contact?.title || 'Contact',
    site?.meta?.contact?.description || ''
  )

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!site) return
    const text = [
      `Hello ${site.name}!`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Wedding date: ${form.weddingDate || 'TBD'}`,
      `Message: ${form.message}`,
    ].join('\n')

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
    setSent(true)
    setForm(empty)
  }

  if (!ready || !content || !site) {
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
        <div className="container contact-grid">
          <div className="contact-info reveal">
            <h2>Get in touch</h2>
            <p>
              Whether it&apos;s an intimate temple wedding in Kerala or a garden
              celebration in Bangalore — we&apos;d love to hear about your day.
            </p>
            <div className="contact-list">
              <div>
                <strong>Phone</strong>
                <a href={`tel:+91${site.phone}`}>{site.phoneDisplay}</a>
              </div>
              <div>
                <strong>WhatsApp</strong>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat with us
                </a>
              </div>
              <div>
                <strong>Instagram</strong>
                <a href={site.instagram} target="_blank" rel="noreferrer">
                  {site.handle}
                </a>
                <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                  also {site.handleAlt}
                </span>
              </div>
              <div>
                <strong>Based in</strong>
                <span>{site.locations}, India</span>
              </div>
            </div>
          </div>

          <form className="contact-form reveal reveal-delay-1" onSubmit={onSubmit}>
            {sent && (
              <p className="form-success" role="status">
                Opening WhatsApp with your inquiry. We&apos;ll be with you shortly.
              </p>
            )}
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={onChange}
                />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={onChange}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={onChange}
                />
              </div>
              <div className="field">
                <label htmlFor="weddingDate">Wedding date</label>
                <input
                  id="weddingDate"
                  name="weddingDate"
                  type="date"
                  value={form.weddingDate}
                  onChange={onChange}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Tell us about your wedding, location, and vision…"
                value={form.message}
                onChange={onChange}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Send inquiry
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
