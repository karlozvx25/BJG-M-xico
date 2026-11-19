import { Eyebrow } from './ui';

export function Legacy() {
  return (
    <section className="section navy legacy">
      <div className="legacy-intro reveal">
        <div><Eyebrow>07 / EL LEGADO GUADARRAMA</Eyebrow><span className="year">1979<span>DESDE</span></span></div>
        <div>
          <h2>Una trayectoria que pesa.<br /><em>Un legado que responde.</em></h2>
          <p>Desde 1979, la historia de Guadarrama une generaciones, formación y criterio. Una firma que evoluciona sin perder su brújula: lealtad, confianza y honestidad.</p>
          <p className="small">Historia basada en el sitio institucional; hitos sujetos a confirmación documental.</p>
        </div>
      </div>
      <div className="timeline reveal">
        {[
          ['1979', 'El origen', 'Fundación por la familia Guadarrama Torres.'],
          ['1994', 'La mirada académica', 'La trayectoria de la firma incorpora la academia.'],
          ['1999', 'La continuidad', 'Incorporación de una segunda generación de abogados.']
        ].map(([y, t, d]) => (
          <div key={y}>
            <span>{y}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
