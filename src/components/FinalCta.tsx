import { Arrow, Eyebrow } from './ui';

export function FinalCta({ onContact }: { onContact: () => void }) {
  return (
    <section id="contacto" className="final-cta navy">
      <Eyebrow>ESTRATEGIA · PROTECCIÓN · EJECUCIÓN</Eyebrow>
      <h2 className="reveal">El siguiente<br />movimiento <em>importa.</em></h2>
      <div className="final-cta-bottom">
        <p>Antes de decidir, construyamos perspectiva.<br />Conversemos sobre lo que necesita proteger.</p>
        <button className="button gold" onClick={() => onContact()}>Analicemos su caso <Arrow /></button>
      </div>
    </section>
  );
}
