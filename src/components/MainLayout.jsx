import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import './MainLayout.css'

/**
 * Layout utama aplikasi yang membungkus Navbar, area konten <Outlet />, dan Footer.
 */
function MainLayout() {
  return (
    <div className="layout-shell">
      <Navbar />

      <main className="container layout-main">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout
