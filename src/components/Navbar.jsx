import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import { useBodyScrollLock } from '../hooks/useUI'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/films', label: 'Films' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar({ overHero = false }) {
  const { content } = useContent()
  const site = content?.site
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useBodyScrollLock(open)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const close = () => setOpen(false)

  return (
    <>
      <header
        className={`navbar ${overHero ? 'is-over-hero' : 'is-solid'} ${
          solid || open ? 'is-solid' : ''
        } ${open ? 'is-menu-open' : ''}`}
      >
        <div className="nav-inner">
          <Link to="/" className="nav-brand" onClick={close}>
            {site?.name || 'TK Wedding Stories'}
            <span>{site?.locations || ''}</span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className={`nav-toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} onClick={close}>
            {l.label}
          </NavLink>
        ))}
        <p className="mobile-meta">
          {site?.handle}
          <br />
          {site?.phoneDisplay}
        </p>
      </div>
    </>
  )
}
