import { NavLink, Outlet } from 'react-router-dom'

export function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav">
          <NavLink className="brand" to="/">
            <img src="/logo-alma-misionera.svg" alt="Alma Misionera" />
            <span>Fundación Alma Misionera</span>
          </NavLink>
          <nav className="nav-links" aria-label="Navegación principal">
            <NavLink to="/nosotros">Nosotros</NavLink>
            <a href="/#proposito">Propósito</a>
            <NavLink className="button" to="/contacto">Conversemos</NavLink>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <strong>Alma Misionera</strong>
          <small>Una misión que se convierte en acción.</small>
        </div>
      </footer>
    </div>
  )
}
