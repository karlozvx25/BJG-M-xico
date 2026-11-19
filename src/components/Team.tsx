import { Arrow, Eyebrow } from './ui';

export function Team({ onProfile }: { onProfile: (index: number) => void }) {
  return (
    <section id="firma" className="section light team">
      <div className="section-top">
        <Eyebrow>06 / LA FUERZA DEL TRABAJO COLEGIADO</Eyebrow>
        <span className="section-note">PERSONAS REALES. CRITERIO COMPARTIDO.</span>
      </div>
      <div className="split reveal">
        <h2>Una firma.<br /><em>Distintas miradas.</em></h2>
        <div>
          <p className="lead">El conocimiento se especializa. La estrategia se construye en equipo.</p>
          <p>Cada asunto requiere las preguntas y las perspectivas adecuadas. Aquí conocerá a las personas que aportan ese criterio.</p>
        </div>
      </div>
      <div className="team-grid">
        {[3, 0, 2].map((photo, i) => (
          <article className="person reveal" key={photo}>
            <button className="person-image" onClick={() => onProfile(i)} aria-label={`Ver perfil pendiente ${i + 1}`}>
              <img src={`/images/team-${photo}.webp`} alt={`Retrato real de integrante BJG; identidad por confirmar, perfil ${i + 1}`} loading="lazy" width="800" height="1000" />
              <span>CONOCER PERFIL <Arrow /></span>
            </button>
            <h3>[Nombre del especialista]</h3>
            <p>[Cargo y área por confirmar]</p>
          </article>
        ))}
      </div>
      <p className="small">Fotografías del levantamiento de BJG. Nombres, cargos, formación, cédulas y autorización editorial por confirmar.</p>
    </section>
  );
}
