import { useState } from 'react'

const INSTAGRAM_URL = 'https://www.instagram.com/fundacionalmamisionera/reposts/'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="landing-header">
      <div className="wide-container nav-bar">
        <a href="/" className="landing-brand" onClick={closeMenu}>
          <img src="/logo-mark.png" alt="Fundación Alma Misionera" />
        </a>

        <nav className={`landing-nav ${menuOpen ? 'is-open' : ''}`}>
          <a href="/" onClick={closeMenu}>
            Inicio
          </a>
          <a href="/#mision" onClick={closeMenu}>
            Nuestra labor
          </a>
          <a href="/nosotros" onClick={closeMenu}>
            Sobre nosotros
          </a>
          <a href="/#transparencia" onClick={closeMenu}>
            Transparencia ESAL
          </a>
          <a
            className="pink-button"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Apoyar misión
          </a>
        </nav>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>
    </header>
  )
}
