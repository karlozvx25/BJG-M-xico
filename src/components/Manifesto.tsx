import { Eyebrow } from './ui';

export function Manifesto() {
  return (
    <section className="manifesto charcoal">
      <Eyebrow>04 / HONESTIDAD RADICAL</Eyebrow>
      <h2 className="reveal">No todo caso<br />debe <em>litigarse.</em></h2>
      <div className="manifesto-bottom reveal">
        <p>Y no toda respuesta<br />es la que espera escuchar.</p>
        <div>
          <p>Decirle cuándo actuar. Cuándo negociar. Cuándo no avanzar. La honestidad consiste en explicar las posibilidades y los límites, incluso cuando la mejor ruta no es un juicio.</p>
          <span className="signature">NUESTRO COMPROMISO: CRITERIO ANTES QUE PROMESAS.</span>
        </div>
      </div>
    </section>
  );
}
