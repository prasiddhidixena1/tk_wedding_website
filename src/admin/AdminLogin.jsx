import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  loginAdmin,
  getAdminSession,
  isSupabaseConfigured,
  ADMIN_EMAIL,
} from '../data/contentStore'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [checking, setChecking] = useState(true)
  const [loggedIn, setLoggedIn] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const session = await getAdminSession()
        if (!cancelled) setLoggedIn(Boolean(session))
      } finally {
        if (!cancelled) setChecking(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  if (checking) {
    return (
      <div className="admin-login">
        <div className="admin-login-card admin-login-card--loading">
          <div className="admin-login-spinner" aria-hidden="true" />
          <p>Checking session…</p>
        </div>
      </div>
    )
  }

  if (loggedIn) {
    return <Navigate to="/admin" replace />
  }

  async function onSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (!isSupabaseConfigured) {
        setError(
          'Database is not connected. Add your Supabase keys to .env, then restart the app.'
        )
        return
      }
      await loginAdmin(password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed. Check your password and try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login-backdrop" aria-hidden="true" />

      <form className="admin-login-card" onSubmit={onSubmit}>
        <div className="admin-login-brand">
          <span className="admin-login-mark">TK</span>
          <div>
            <p className="admin-login-eyebrow">TK Wedding Stories</p>
            <h1>Admin login</h1>
          </div>
        </div>

        <p className="admin-login-lead">
          Sign in with your email and password to manage the website.
        </p>

        {!isSupabaseConfigured && (
          <div className="admin-login-alert" role="alert">
            Supabase is not connected yet. Add <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> to your <code>.env</code> file.
          </div>
        )}

        <div className="admin-field">
          <label className="admin-label" htmlFor="admin-email">
            Email
          </label>
          <input
            id="admin-email"
            type="email"
            className="admin-input"
            value={ADMIN_EMAIL}
            readOnly
            tabIndex={-1}
            aria-readonly="true"
          />
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="admin-pass">
            Password
          </label>
          <div className="admin-pass-wrap">
            <input
              id="admin-pass"
              type={showPass ? 'text' : 'password'}
              className="admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              autoComplete="current-password"
              placeholder="Enter password"
              required
            />
            <button
              type="button"
              className="admin-pass-toggle"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? 'Hide password' : 'Show password'}
            >
              {showPass ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        {error && (
          <p className="admin-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="admin-btn admin-btn-primary admin-login-submit"
          disabled={busy || !password}
        >
          {busy ? 'Signing in…' : 'Sign in to admin'}
        </button>

        <Link to="/" className="admin-login-back">
          ← Back to website
        </Link>
      </form>
    </div>
  )
}
