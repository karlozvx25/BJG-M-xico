import { useState } from 'react';
import { Eyebrow } from './ui';

export function Portal() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <p className="notice">Vista demostrativa con datos ficticios. No es un portal conectado y no solicita credenciales.</p>
      <div className="portal-tabs">
        {['Resumen', 'Documentos', 'Actividad'].map((t, i) => (
          <button key={t} aria-pressed={tab === i} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      <div className="portal-panel" aria-live="polite">
        <Eyebrow>EXPEDIENTE DEMO-001 · EJEMPLO</Eyebrow>
        {tab === 0 ? (
          <>
            <h3>Análisis de antecedentes</h3>
            <p>Etapa ilustrativa: revisión colegiada.</p>
            <ol className="status-list">
              <li>✓ Información inicial recibida</li>
              <li>◉ Revisión de documentos</li>
              <li>○ Definición de próximos pasos</li>
            </ol>
            <p className="small">Próxima acción de ejemplo: completar antecedentes.</p>
          </>
        ) : tab === 1 ? (
          <>
            <h3>Documentos de ejemplo</h3>
            <p>Sin archivos reales ni información de clientes.</p>
            <ul className="status-list">
              <li>Antecedentes · ejemplo de documento recibido</li>
              <li>Acuerdos · ejemplo de documento pendiente</li>
            </ul>
          </>
        ) : (
          <>
            <h3>Una ruta visible.</h3>
            <ol className="status-list">
              <li>01 · Apertura del expediente de demostración</li>
              <li>02 · Asignación de revisión ilustrativa</li>
              <li>03 · Solicitud de información de ejemplo</li>
            </ol>
          </>
        )}
      </div>
    </>
  );
}
