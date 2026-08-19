import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom'
import { logoutAdmin, isSupabaseConfigured } from '../data/contentStore'
import { useContent } from '../context/ContentContext'

const nav = [
  { to: '/admin', end: true, label: 'Dashboard', blurb: 'Overview' },
  { to: '/admin/home', label: 'Home page', blurb: 'Hero, intro, testimonials…' },
  { to: '/admin/portfolio', label: 'Portfolio', blurb: 'Gallery photos' },
  { to: '/admin/films', label: 'Films & Reels', blurb: 'Videos & thumbnails' },
  { to: '/admin/stories', label: 'Love stories', blurb: 'Story pages' },
  { to: '/admin/about', label: 'About page', blurb: 'Bio & portrait' },
  { to: '/admin/contact', label: 'Contact & site', blurb: 'Phone, WhatsApp, SEO' },
  { to: '/admin/settings', label: 'Settings', blurb: 'Password & backup' },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const { saving, saveError } = useContent()

  async function logout() {
    await logoutAdmin()
    navigate('/admin/login')
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <strong>TK Admin</strong>
          <span>
            {isSupabaseConfigured ? 'Saved in Supabase' : 'Supabase not connected'}
          </span>
        </div>
        <nav className="admin-nav" aria-label="Admin sections">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              <span className="admin-nav-label">{item.label}</span>
              <span className="admin-nav-blurb">{item.blurb}</span>
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-foot">
          <Link to="/" target="_blank" className="admin-btn admin-btn-ghost">
            View website
          </Link>
          <button type="button" className="admin-btn admin-btn-ghost" onClick={logout}>
            Log out
          </button>
          {saving && <p className="admin-saving-note">Saving to database…</p>}
          {saveError && <p className="admin-saving-note" style={{ color: '#f0a8a0' }}>{saveError}</p>}
        </div>
      </aside>
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  )
}
