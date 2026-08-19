import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'
import '../styles/navbar.css'
import '../styles/footer.css'
import '../styles/lightbox.css'
import '../styles/pages.css'

export default function Layout() {
  const { pathname } = useLocation()
  const overHero = pathname === '/' || pathname.startsWith('/stories/')

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar overHero={overHero} />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
