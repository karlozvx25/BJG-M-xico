import { useState } from 'react';
import { Eyebrow } from './ui';
import { method } from '../content';

export function Method() {
  const [step, setStep] = useState(0);
  return (
    <section id="metodo" className="section navy method">
      <div className="section-top">
        <Eyebrow>02 / EL MÉTODO BJG</Eyebrow>
        <span className="section-note">PENSAR CON RIGOR. ACTUAR CON DIRECCIÓN.</span>
      </div>
      <div className="split reveal">
        <h2>Más criterio.<br /><em>Mejores decisiones.</em></h2>
        <p className="lead">Una decisión jurídica importante no debería depender de una sola opinión. Nuestro método convierte el trabajo colegiado en una estrategia que usted puede comprender.</p>
      </div>
      <div className="method-nav" role="group" aria-label="Pasos del Método BJG">
        {method.map((m, i) => (
          <button key={m.title} aria-pressed={step === i} aria-controls="method-content" className={step === i ? 'active' : ''} onClick={() => setStep(i)}>
            <span>0{i + 1}</span>{m.title}
          </button>
        ))}
      </div>
      <div className="method-progress" aria-hidden="true">
        <span style={{ width: `${(step + 1) / 6 * 100}%` }} />
      </div>
      <div id="method-content" className="method-content" aria-live="polite">
        <span className="method-number">0{step + 1}</span>
        <div>
          <Eyebrow>{method[step].title}</Eyebrow>
          <h3>{method[step].subtitle}</h3>
          <p>{method[step].text}</p>
          <div className="method-output">
            <span>EL OBJETIVO</span>{method[step].output}
          </div>
        </div>
        <button className="circle-button" aria-label={step === 5 ? 'Volver al primer paso' : 'Siguiente paso del método'} onClick={() => setStep((step + 1) % 6)}>→</button>
      </div>
    </section>
  );
}
