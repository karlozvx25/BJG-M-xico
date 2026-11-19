import { Arrow } from './ui';

export function ProofBand() {
  return (
    <section className="proof-band" aria-label="Trayectoria y resultados de BJG">
      <div className="proof-origin">
        <span className="proof-label">UNA FIRMA CON HISTORIA</span>
        <strong>1979</strong>
        <span>El origen de nuestro legado.</span>
      </div>
      <div className="proof-result">
        <span className="proof-label">EL PESO DE LOS RESULTADOS</span>
        <strong><span>+</span>$1,800<span className="proof-unit">M</span></strong>
        <h2>Millones de pesos ganados en juicios.¹</h2>
        <p>La trayectoria se construye con hechos. La estrategia empieza con lo que usted necesita proteger.</p>
      </div>
      <a className="proof-link" href="#experiencia">CONOZCA NUESTRA EXPERIENCIA <Arrow /></a>
      <p className="proof-footnote">¹ Más de $1,800 millones MXN: cifra proporcionada por el despacho. Periodo, metodología de acumulación y respaldo documental pendientes de validación. Los resultados previos no garantizan resultados futuros.</p>
    </section>
  );
}
