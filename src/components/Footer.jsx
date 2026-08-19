import { Link } from 'react-router-dom'
import { useContent } from '../context/ContentContext'

export default function Footer() {
  const { content } = useContent()
  const site = content?.site

  if (!site) return null

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p className="footer-tag">
            Premium wedding photography & cinematography — candid, timeless,
            storytelling-driven across {site.locations}.
          </p>
          <Link to="/contact" className="btn btn-light">
            Let&apos;s tell your story
          </Link>
        </div>

        <div>
          <h4>Explore</h4>
          <div className="footer-links">
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/films">Films & Reels</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h4>Connect</h4>
          <div className="footer-links">
            <a href={site.instagram} target="_blank" rel="noreferrer">
              {site.handle}
            </a>
            <a href={`tel:+91${site.phone}`}>{site.phoneDisplay}</a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <span>{site.locations}</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <div className="footer-bottom-right">
          <span>Photographer: {site.photographer}</span>
          <Link to="/admin/login" className="footer-admin-link">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
