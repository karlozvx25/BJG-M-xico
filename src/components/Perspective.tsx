import { Eyebrow } from './ui';

export function Perspective() {
  return (
    <section id="perspectiva" className="section light tension">
      <div className="section-top">
        <Eyebrow>01 / CAMBIAR LA PERSPECTIVA</Eyebrow>
        <span className="section-note">ANTICIPAR TAMBIÉN ES DEFENDER.</span>
      </div>
      <div className="split reveal">
        <h2>El derecho no empieza<br />en el <em>juicio.</em></h2>
        <div>
          <p className="lead">Empieza cuando firma. Cuando invierte. Cuando decide en quién confiar.</p>
          <p>Muchos riesgos toman forma antes de que exista un conflicto. Nuestra mirada comienza ahí: en las decisiones que todavía podemos revisar, ordenar y proteger.</p>
        </div>
      </div>
      <div className="risk-grid reveal">
        {[
          ['01', 'Una firma sin contexto.', 'Un acuerdo puede comprometer más de lo que parece.'],
          ['02', 'Un patrimonio sin estructura.', 'Lo que construyó merece decisiones con perspectiva.'],
          ['03', 'Un conflicto sin estrategia.', 'Actuar con urgencia también exige detenerse a analizar.']
        ].map(([n, t, d]) => (
          <div key={n}>
            <span className="number">{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
