import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Arrow, Eyebrow } from './ui';

export function Hero({ onContact, introDelay }: { onContact: () => void; introDelay: number }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setOn(true), introDelay);
    return () => window.clearTimeout(t);
  }, [introDelay]);

  return (
    <section className="hero" id="inicio">
      <div className="hero-photo">
        <picture>
          <source media="(max-width: 640px)" srcSet="/images/hero-equipo-mobile.webp" />
          <img src="/images/hero-equipo.webp" alt="Equipo de Bufete Jurídico Guadarrama en su oficina de Toluca" fetchPriority="high" width="2400" height="1600" />
        </picture>
      </div>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content">
        <Eyebrow>BUFETE JURÍDICO GUADARRAMA · TOLUCA, ESTADO DE MÉXICO</Eyebrow>
        <h1 className="hero-title">
          <span className={`hero-line lightwall${on ? ' is-on' : ''}`} style={{ '--i': 0 } as CSSProperties}>Un caso complejo</span>
          <span className={`hero-line lightwall${on ? ' is-on' : ''}`} style={{ '--i': 1 } as CSSProperties}>necesita más que</span>
          <span className={`hero-line lightwall${on ? ' is-on' : ''}`} style={{ '--i': 2 } as CSSProperties}><em>una opinión.</em></span>
        </h1>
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
