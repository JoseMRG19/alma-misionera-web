import { Link } from 'react-router-dom'

const values = [
  {
    title: 'Servicio',
    text: 'Ponemos nuestras capacidades al servicio de las personas y comunidades que necesitan acompañamiento.',
  },
  {
    title: 'Dignidad',
    text: 'Cada acción parte del respeto, la escucha y el reconocimiento del valor de cada historia.',
  },
  {
    title: 'Transparencia',
    text: 'Construimos confianza comunicando con claridad cómo avanzamos y qué recursos hacen posible la misión.',
  },
]

export function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-intro">
        <div className="wide-container about-intro-grid">
          <div>
            <span className="eyebrow">Sobre nosotros</span>
            <h1>Una misión que se convierte en acción.</h1>
          </div>
          <p>
            Alma Misionera es una fundación creada para servir con cercanía, compromiso y
            esperanza. Creemos que el bienestar de una comunidad se construye cuando las
            personas se sienten escuchadas, acompañadas y capaces de participar en su
            propio futuro.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="wide-container about-story-grid">
          <div className="about-mark">
            <img src="/logo-alma-misionera.svg" alt="" />
          </div>
          <div>
            <span className="eyebrow">Nuestra identidad</span>
            <h2>Servir con el corazón también es trabajar con propósito.</h2>
            <p>
              Nacimos con el deseo de acompañar a quienes más lo necesitan y abrir
              espacios para que la solidaridad se transforme en acciones concretas. Por
              eso, nuestra labor combina asistencia social, acompañamiento integral y una
              red de personas dispuestas a sumar.
            </p>
            <p>
              Esta página crecerá junto a la fundación para contar nuestras historias,
              presentar nuestros proyectos y mostrar de forma clara el impacto que
              construimos con voluntarios, aliados y comunidades.
            </p>
          </div>
        </div>
      </section>

      <section className="about-purpose">
        <div className="wide-container purpose-grid">
          <article>
            <span className="eyebrow">Misión</span>
            <h2>Acompañar para transformar.</h2>
            <p>
              Desarrollar acciones sociales y comunitarias que lleven apoyo, esperanza y
              oportunidades a personas y familias en situación de vulnerabilidad.
            </p>
          </article>
          <article>
            <span className="eyebrow">Visión</span>
            <h2>Comunidades con más posibilidades.</h2>
            <p>
              Ser una organización cercana y confiable, reconocida por convertir la
              solidaridad en procesos que fortalecen la dignidad y el tejido social.
            </p>
          </article>
        </div>
      </section>

      <section className="about-values">
        <div className="wide-container">
          <div className="about-section-heading">
            <span className="eyebrow">Lo que nos guía</span>
            <h2>Valores para hacer las cosas bien.</h2>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <article className={`value-card value-card-${index + 1}`} key={value.title}>
                <span>0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="wide-container about-cta-inner">
          <div>
            <span className="eyebrow">Seguimos construyendo</span>
            <h2>Tu apoyo también puede ser parte de esta historia.</h2>
          </div>
          <Link className="blue-button" to="/#contacto">
            Conoce cómo sumarte <span>→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
