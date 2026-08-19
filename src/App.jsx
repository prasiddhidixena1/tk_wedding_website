import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Films from './pages/Films'
import About from './pages/About'
import Contact from './pages/Contact'
import Story from './pages/Story'
import NotFound from './pages/NotFound'
import RequireAdmin from './admin/RequireAdmin'
import AdminLayout from './admin/AdminLayout'
import AdminLogin from './admin/AdminLogin'
import AdminDashboard from './admin/AdminDashboard'
import HomeEditor from './admin/pages/HomeEditor'
import PortfolioEditor from './admin/pages/PortfolioEditor'
import FilmsEditor from './admin/pages/FilmsEditor'
import StoriesEditor from './admin/pages/StoriesEditor'
import AboutEditor from './admin/pages/AboutEditor'
import ContactEditor from './admin/pages/ContactEditor'
import SettingsEditor from './admin/pages/SettingsEditor'
import './styles/admin.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminLayout />
            </RequireAdmin>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="home" element={<HomeEditor />} />
          <Route path="portfolio" element={<PortfolioEditor />} />
          <Route path="films" element={<FilmsEditor />} />
          <Route path="stories" element={<StoriesEditor />} />
          <Route path="about" element={<AboutEditor />} />
          <Route path="contact" element={<ContactEditor />} />
          <Route path="settings" element={<SettingsEditor />} />
        </Route>

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="films" element={<Films />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="stories/:slug" element={<Story />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  )
}
