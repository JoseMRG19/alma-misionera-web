import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container" style={{ display: 'contents' }}>
          <div className="hero-copy">
            <p className="eyebrow">Fundación Alma Misionera</p>
            <h1>Donde la esperanza toma forma.</h1>
            <p>Impulsamos acciones que ponen a las personas y sus comunidades en el centro. Una fundación joven, cercana y decidida a servir.</p>
            <Link className="button" to="/nosotros">Conoce nuestra misión</Link>
          </div>
          <div className="hero-art" aria-hidden="true">
            <img className="logo-mark" src="/logo-alma-misionera.svg" alt="" />
          </div>
        </div>
      </section>
      <section id="proposito" className="container intro">
        <div><p className="eyebrow">Nuestro norte</p><h2>Servir con sentido.</h2></div>
        <p>Creemos en una sociedad donde cada persona pueda desarrollar su potencial y participar en la construcción de un futuro más justo. Esta landing crecerá con nuestras historias, programas y formas de sumarse.</p>
      </section>
      <section className="container principles" aria-label="Principios">
        <article className="principle"><h3>Cercanía</h3><p>Escuchamos antes de actuar y construimos junto a cada comunidad.</p></article>
        <article className="principle"><h3>Acción</h3><p>Convertimos las buenas intenciones en acompañamiento concreto.</p></article>
        <article className="principle"><h3>Transparencia</h3><p>Comunicamos con claridad el camino y el impacto que compartimos.</p></article>
      </section>
    </>
  )
}
