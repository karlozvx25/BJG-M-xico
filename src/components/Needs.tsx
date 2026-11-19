import { useState } from 'react';
import { Arrow, Eyebrow } from './ui';
import { needs } from '../content';

export function Needs({ onContact }: { onContact: (need: string) => void }) {
  const [need, setNeed] = useState(0);
  return (
    <section id="proteger" className="section light needs">
      <div className="section-top">
        <Eyebrow>03 / SU SITUACIÓN, NUESTRO PUNTO DE PARTIDA</Eyebrow>
      </div>
      <div className="split reveal">
        <h2>¿Qué necesita<br /><em>proteger?</em></h2>
        <p className="lead">No necesita saber cómo se llama su problema jurídico. Empecemos por lo que importa para usted.</p>
      </div>
      <div className="needs-layout">
        <div className="needs-nav" role="group" aria-label="Necesidades jurídicas">
          {needs.map((n, i) => (
            <button key={n.title} aria-pressed={need === i} aria-controls="need-content" onClick={() => setNeed(i)} className={need === i ? 'active' : ''}>
              <span>0{i + 1}</span>{n.title}<span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div className="needs-detail" id="need-content" aria-live="polite">
          <Eyebrow>{needs[need].question}</Eyebrow>
          <h3>{needs[need].object}</h3>
          <p>{needs[need].text}</p>
          <ul>{needs[need].topics.map(t => <li key={t}>{t}</li>)}</ul>
          <p className="small">Rutas de orientación; el alcance del servicio se define tras el análisis del asunto.</p>
          <button className="text-link ink" onClick={() => onContact(needs[need].title)}>Hablemos de su situación <Arrow /></button>
        </div>
      </div>
    </section>
  );
}
