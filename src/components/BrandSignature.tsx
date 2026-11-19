import { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { Eyebrow } from './ui';

export function BrandSignature() {
  const [iteration, setIteration] = useState(0);
  return (
    <section id="legado-en-accion" className="signature-section navy">
      <div className="signature-stage reveal">
        <div className="signature-motion" key={iteration}>
          <div className="signature-orbit orbit-one" />
          <div className="signature-orbit orbit-two" />
          <div className="signature-axis" />
          <div className="signature-emblem"><BrandLogo monogram /></div>
          <span className="signature-light" />
        </div>
        <div className="signature-coordinates"><span>OBSERVAR.</span><span>COMPRENDER.</span><span>ACTUAR.</span></div>
        <button className="signature-replay" onClick={() => setIteration(i => i + 1)} aria-label="Repetir animación del emblema Guadarrama">↻ <span>REPETIR SECUENCIA</span></button>
      </div>
      <div className="signature-statement reveal">
        <Eyebrow>EL PESO DE UNA FIRMA · DESDE 1979</Eyebrow>
        <h2>El prestigio<br />no se declara.<br /><em>Se construye.</em></h2>
        <p>Con cada decisión. Con cada argumento. Con el rigor de quienes saben lo que está en juego.</p>
        <div className="signature-principles"><span>ESTRATEGIA</span><span>PROTECCIÓN</span><span>EJECUCIÓN</span></div>
        <p className="signature-caption">BJG — INTELIGENCIA JURÍDICA EN ACCIÓN</p>
      </div>
    </section>
  );
}
