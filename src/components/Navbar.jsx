import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useProductContext } from '../context/ProductContext'
import './Navbar.css'

/**
 * Navigasi editorial minimalis dengan menu berbentuk pill tanpa reload halaman,
 * dilengkapi Local State (isMenuOpen) untuk toggle menu responsif di layar HP.
 */
function Navbar() {
  const { localProducts } = useProductContext()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleCloseMenu = () => setIsMenuOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={handleCloseMenu}>
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">KatalogKu</span>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2">
            {isMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>

        <div
          id="primary-navigation"
          className={`navbar-collapse ${isMenuOpen ? 'is-open' : ''}`}
        >
          <nav className="navbar-pills" aria-label="Menu navigasi utama">
            <NavLink
              to="/"
              end
              onClick={handleCloseMenu}
              className={({ isActive }) => `pill-link ${isActive ? 'is-active' : ''}`}
            >
              Katalog Produk
            </NavLink>
            <NavLink
              to="/tambah"
              onClick={handleCloseMenu}
              className={({ isActive }) => `pill-link ${isActive ? 'is-active' : ''}`}
            >
              Tambah Produk
              {localProducts.length > 0 && (
                <span className="pill-count">{localProducts.length}</span>
              )}
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Navbar
