import { Link } from 'react-router-dom'
import { useContent } from '../context/ContentContext'

const pages = [
  {
    to: '/admin/home',
    title: 'Home page',
    what: 'Hero video/photo, intro text, categories, testimonials, Instagram strip, and the bottom call-to-action.',
    tip: 'Start here for the first screen visitors see.',
  },
  {
    to: '/admin/portfolio',
    title: 'Portfolio gallery',
    what: 'All gallery photos. Add, remove, change category (Wedding, Pre-Wedding, Destination, Candid), and alt text.',
    tip: 'Upload JPG, PNG, WebP, GIF, AVIF, BMP, or HEIC.',
  },
  {
    to: '/admin/films',
    title: 'Films & Reels',
    what: 'Film titles, durations, thumbnail photos, and video files or links.',
    tip: 'Large videos: paste a hosted MP4 URL instead of uploading.',
  },
  {
    to: '/admin/stories',
    title: 'Love stories',
    what: 'Each couple story page — cover, hero, narrative, and photo gallery.',
    tip: 'Stories also appear on the Home page.',
  },
  {
    to: '/admin/about',
    title: 'About page',
    what: 'Portrait photo, bio, philosophy, achievements, and the stats strip.',
    tip: 'Stats (200+, 8+ years…) are shared with Home.',
  },
  {
    to: '/admin/contact',
    title: 'Contact & site info',
    what: 'Phone, WhatsApp, Instagram, email, locations, brand name, and page SEO titles.',
    tip: 'These details feed the navbar, footer, and contact form.',
  },
]

export default function AdminDashboard() {
  const { content, ready } = useContent()

  if (!ready || !content) {
    return <p className="admin-loading">Loading content…</p>
  }

  const counts = {
    portfolio: content.portfolio.length,
    films: content.films.length,
    stories: content.stories.length,
    testimonials: content.testimonials.length,
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Dashboard</h1>
        <p>
          Choose a page below. Upload photos and edit text, then hit{' '}
          <strong>Save changes</strong> — everything is stored in Supabase so it stays online
          permanently.
        </p>
      </header>

      <div className="admin-stat-row">
        <div className="admin-stat">
          <strong>{counts.portfolio}</strong>
          <span>Portfolio photos</span>
        </div>
        <div className="admin-stat">
          <strong>{counts.stories}</strong>
          <span>Love stories</span>
        </div>
        <div className="admin-stat">
          <strong>{counts.films}</strong>
          <span>Films & reels</span>
        </div>
        <div className="admin-stat">
          <strong>{counts.testimonials}</strong>
          <span>Testimonials</span>
        </div>
      </div>

      <div className="admin-dash-grid">
        {pages.map((p) => (
          <Link key={p.to} to={p.to} className="admin-dash-card">
            <h2>{p.title}</h2>
            <p>{p.what}</p>
            <span className="admin-dash-tip">{p.tip}</span>
            <span className="admin-dash-go">Open editor →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
