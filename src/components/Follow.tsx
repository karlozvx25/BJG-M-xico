import { Arrow, Eyebrow } from './ui';

export function Follow({ onPortal }: { onPortal: () => void }) {
  return (
    <section id="seguimiento" className="section follow">
      <div className="follow-copy reveal">
        <Eyebrow>09 / TECNOLOGÍA CON PROPÓSITO</Eyebrow>
        <h2>La claridad<br />necesita<br /><em>seguimiento.</em></h2>
        <p>Conocer el estado de un asunto, los documentos pendientes y el próximo paso ayuda a tomar decisiones con perspectiva.</p>
        <button className="text-link ink" onClick={onPortal}>Explorar seguimiento de expedientes <Arrow /></button>
        <p className="small">Experiencia propuesta. Integración y funciones del portal real por confirmar.</p>
      </div>
      <div className="dashboard reveal">
        <div className="dashboard-top">
          <span>BJG / SEGUIMIENTO</span>
          <span className="demo-tag">DEMO</span>
        </div>
        <div className="dashboard-body">
          <Eyebrow>EXPEDIENTE ILUSTRATIVO · DEMO-001</Eyebrow>
          <h3>Cada paso, en contexto.</h3>
          <div className="dashboard-status"><span className="dot" /> En análisis colegiado</div>
          <div className="dashboard-line"><span /></div>
          <div className="dashboard-stages"><span>Entender</span><span>Analizar</span><span>Contrastar</span></div>
          <div className="dashboard-next">
            <span>PRÓXIMO MOVIMIENTO</span>
            <p>Revisar antecedentes<br />y definir alternativas.</p>
            <span aria-hidden="true">↗</span>
          </div>
          <p className="small">Sin datos reales de clientes.</p>
        </div>
      </div>
    </section>
  );
}
