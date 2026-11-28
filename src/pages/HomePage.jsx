import { useMemo, useState } from 'react'

const INSTAGRAM_URL = 'https://www.instagram.com/fundacionalmamisionera/reposts/'

const documents = [
  ['Balance de Apertura', 'Financiero', 'Junio 2026', 'balance-de-apertura.pdf'],
  ['Acta de Constitución', 'Legal', 'Junio 2026', 'acta-de-constitucion.pdf'],
  [
    'Certificado de Existencia y Representación',
    'Legal',
    '21 de junio',
    'certificado-de-existencia.pdf',
  ],
  [
    'Acta de Autorización Régimen ESAL',
    'Tributario',
    'Noviembre 2026',
    'acta-autorizacion-esal.pdf',
  ],
  [
    'Estatutos Fundación Alma Misionera',
    'Legal',
    'Junio 2026',
    'estatutos-alma-misionera.pdf',
  ],
  [
    'Certificación de Antecedentes',
    'Legal',
    'Junio 2026',
    'certificacion-de-antecedentes.pdf',
  ],
  ['Declaración de Renta', 'Tributario', 'Vigencia actual', 'declaracion-de-renta.pdf'],
].map(([title, category, date, file], id) => ({
  id,
  title,
  category,
  date,
  file,
}))

function Icon({ children, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function HeartIcon() {
  return (
    <Icon size={17}>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
    </Icon>
  )
}
function ShieldIcon() {
  return (
    <Icon>
      <path d="m12 3 7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  )
}
function FileIcon() {
  return (
    <Icon size={24}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </Icon>
  )
}
function ExternalIcon() {
  return (
    <Icon size={16}>
      <path d="M14 3h7v7M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </Icon>
  )
}
function DownloadIcon() {
  return (
    <Icon size={16}>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16" />
    </Icon>
  )
}

export function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('Todos')
  const categories = ['Todos', 'Legal', 'Financiero', 'Tributario']
  const filteredDocuments = useMemo(
    () =>
      filter === 'Todos' ? documents : documents.filter((doc) => doc.category === filter),
    [filter],
  )
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="wide-container nav-bar">
          <a href="#inicio" className="landing-brand" onClick={closeMenu}>
            <img src="/logo-alma-misionera.svg" alt="Logo Fundación Alma Misionera" />
            <span>
              <small>Fundación</small>
              <strong>Alma Misionera</strong>
            </span>
          </a>
          <nav className={`landing-nav ${menuOpen ? 'is-open' : ''}`}>
            <a href="#inicio" onClick={closeMenu}>
              Inicio
            </a>
            <a href="#mision" onClick={closeMenu}>
              Nuestra labor
            </a>
            <a href="#transparencia" onClick={closeMenu}>
              Transparencia ESAL
            </a>
            <a
              className="pink-button"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              <HeartIcon /> Apoyar misión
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

      <section id="inicio" className="landing-hero">
        <div className="wide-container hero-layout">
          <div className="hero-text">
            <span className="badge">
              <i /> Entidad Sin Ánimo de Lucro (ESAL)
            </span>
            <h1>
              Transformamos vidas, <em>sirviendo con el corazón.</em>
            </h1>
            <p>
              En la <b>Fundación Alma Misionera</b> trabajamos con fe, compromiso y total
              transparencia para llevar esperanza y bienestar a las comunidades que más lo
              necesitan.
            </p>
            <div className="hero-actions">
              <a href="#mision" className="blue-button">
                Conoce nuestra labor <span>→</span>
              </a>
              <a href="#transparencia" className="outline-button">
                <ShieldIcon /> Ver documentos ESAL
              </a>
            </div>
          </div>
          <div className="hero-card-wrap">
            <div className="glow glow-gold" />
            <div className="glow glow-pink" />
            <div className="hero-card">
              <div className="logo-panel">
                <img src="/logo-alma-misionera.svg" alt="" />
                <p>“Servir con el corazón.”</p>
              </div>
              <div className="stats">
                <div>
                  <b>100%</b>
                  <small>Transparencia</small>
                </div>
                <div>
                  <b>ESAL</b>
                  <small>Régimen Especial</small>
                </div>
                <div>
                  <b>Fe</b>
                  <small>Y acción social</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="mision" className="mission-section">
        <div className="wide-container">
          <div className="section-heading">
            <span>Nuestro propósito</span>
            <h2>¿Cómo servimos a la comunidad?</h2>
          </div>
          <div className="pillar-grid">
            <article className="pillar pillar-blue">
              <b>01</b>
              <h3>Asistencia Social</h3>
              <p>
                Apoyo directo a familias vulnerables mediante jornadas humanitarias,
                alimentación y acompañamiento cercano.
              </p>
            </article>
            <article className="pillar pillar-pink">
              <b>02</b>
              <h3>Acompañamiento Integral</h3>
              <p>
                Fortalecemos valores espirituales, emocionales y comunitarios para
                reconstruir el tejido social con dignidad.
              </p>
            </article>
            <article className="pillar pillar-gold">
              <b>03</b>
              <h3>Red de Voluntariado</h3>
              <p>
                Conectamos corazones generosos y aliados estratégicos para multiplicar el
                impacto de cada misión.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="transparencia" className="transparency-section">
        <div className="wide-container">
          <div className="transparency-top">
            <div>
              <span className="section-label">
                <ShieldIcon /> Portal de transparencia ESAL
              </span>
              <h2>Documentación legal y financiera</h2>
            </div>
            <div className="filter-list">
              {categories.map((category) => (
                <button
                  className={filter === category ? 'selected' : ''}
                  key={category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="document-grid">
            {filteredDocuments.map((doc) => (
              <article className="document-card" key={doc.id}>
                <div>
                  <div className="doc-top">
                    <span className="file-icon">
                      <FileIcon />
                    </span>
                    <small>{doc.category}</small>
                  </div>
                  <h3>{doc.title}</h3>
                  <p>Actualizado: {doc.date} · PDF</p>
                </div>
                <div className="doc-actions">
                  <a href={`/docs/${doc.file}`} target="_blank" rel="noreferrer">
                    <ExternalIcon /> Ver
                  </a>
                  <a href={`/docs/${doc.file}`} download>
                    <DownloadIcon /> Descargar
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contacto" className="landing-footer">
        <div className="wide-container footer-layout">
          <div>
            <strong>Fundación Alma Misionera</strong>
            <p>Servir con el corazón.</p>
          </div>
          <div className="footer-links">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <small>© {new Date().getFullYear()} Fundación Alma Misionera · ESAL</small>
          </div>
        </div>
      </footer>
    </div>
  )
}
