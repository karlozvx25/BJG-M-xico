import { Arrow, Eyebrow } from './ui';

export function Hero({ onContact }: { onContact: () => void }) {
  return (
    <section className="hero" id="inicio">
      <div className="hero-photo"><img src="/images/team-0.webp" alt="Integrante real del equipo de Bufete Jurídico Guadarrama" fetchPriority="high" width="1067" height="1600" /></div>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content">
        <Eyebrow>BUFETE JURÍDICO GUADARRAMA · MÉXICO</Eyebrow>
        <h1>UN CASO COMPLEJO<br />NECESITA MÁS QUE<br /><em>UNA OPINIÓN.</em></h1>
        <p className="hero-copy">Estrategia, especialización y criterio colegiado para proteger sus decisiones. Distintas perspectivas jurídicas. Una ruta de acción.</p>
        <p className="hero-proof">DESDE 1979 <span /> MÁS DE $1,800 MILLONES MXN GANADOS EN JUICIOS¹</p>
        <div className="hero-buttons">
          <button className="button gold" onClick={() => onContact()}>Analicemos su caso <Arrow /></button>
          <a className="text-link" href="#metodo">Conozca el Método BJG <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="photo-caption"><span className="dot" /> EL CRITERIO SE CONSTRUYE EN EQUIPO</div>
      <div className="hero-bottom">
        <span>INTELIGENCIA JURÍDICA EN ACCIÓN</span>
        <span>ESTRATEGIA <i>·</i> PROTECCIÓN <i>·</i> EJECUCIÓN</span>
        <a href="#perspectiva" aria-label="Explorar la página">EXPLORAR ↓</a>
      </div>
    </section>
  );
}
