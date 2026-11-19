import { Arrow, Eyebrow } from './ui';
import { cases } from '../content';

export function Experience() {
  return (
    <section id="experiencia" className="section light experience">
      <div className="section-top">
        <Eyebrow>05 / EXPERIENCIA QUE SOSTIENE EL CRITERIO</Eyebrow>
      </div>
      <div className="split reveal">
        <h2>Cada asunto exige<br />su propia <em>ruta.</em></h2>
        <p>Así contaremos la experiencia de BJG: qué estaba en juego, qué se analizó y por qué se decidió actuar. Sin revelar lo que debe permanecer confidencial.</p>
      </div>
      <p className="notice">Estructuras narrativas de muestra. Casos, resultados y autorización de publicación pendientes de validación.</p>
      <div className="case-grid">
        {cases.map((c, i) => (
          <article key={c.title} className="case-card reveal">
            <div className="case-head"><span>0{i + 1}</span><span aria-hidden="true">↗</span></div>
            <Eyebrow>{c.category}</Eyebrow>
            <h3>{c.title}</h3>
            <p><strong>Problema</strong>{c.problem}</p>
            <p><strong>Riesgo</strong>{c.risk}</p>
            <details>
              <summary>Explorar estrategia y resultado <span aria-hidden="true">+</span></summary>
              <p><strong>Estrategia</strong>{c.strategy}</p>
              <p><strong>Resultado</strong>{c.result}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
