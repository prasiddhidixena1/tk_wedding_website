import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { getAdminSession, isSupabaseConfigured } from '../data/contentStore'

export default function RequireAdmin({ children }) {
  const location = useLocation()
  const [state, setState] = useState({ loading: true, ok: false })

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      if (!isSupabaseConfigured) {
        if (!cancelled) setState({ loading: false, ok: false })
        return
      }
      const session = await getAdminSession()
      if (!cancelled) setState({ loading: false, ok: Boolean(session) })
    })()
    return () => {
      cancelled = true
    }
  }, [location.pathname])

  if (state.loading) {
    return <p className="admin-loading">Checking admin session…</p>
  }

  if (!state.ok) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  return children
}
