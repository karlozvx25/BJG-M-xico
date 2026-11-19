import { BrandLogo } from './BrandLogo';
import { Eyebrow } from './ui';

export function Footer({
  onContact,
  onPortal,
  onLegal
}: {
  onContact: () => void;
  onPortal: () => void;
  onLegal: (title: string) => void;
}) {
  return (
    <footer className="footer charcoal">
      <div className="footer-main">
        <div><BrandLogo className="footer-logo" /><p>Inteligencia Jurídica en Acción.</p></div>
        <div>
          <Eyebrow>LA FIRMA</Eyebrow>
          <a href="#metodo">Método BJG</a>
          <a href="#firma">Nuestro equipo</a>
          <a href="#pensamiento">Pensamiento BJG</a>
        </div>
        <div>
          <Eyebrow>CONVERSEMOS</Eyebrow>
          <button onClick={() => onContact()}>Analicemos su caso ↗</button>
          <button onClick={onPortal}>Mi expediente ↗</button>
          <span className="small">[Contacto y domicilio por validar]</span>
        </div>
        <div>
          <Eyebrow>UNA MISMA FIRMA</Eyebrow>
          <a href="https://juridicoguadarrama.us/" target="_blank" rel="noreferrer">BJG USA ↗</a>
          <p className="small">Servicios jurídicos en México para quienes viven en Estados Unidos.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} BJG MÉXICO · PROTOTIPO</span>
        <div>
          {['Aviso de privacidad', 'Términos de uso', 'Aviso legal'].map(title => (
            <button key={title} onClick={() => onLegal(title)}>{title}</button>
          ))}
        </div>
        <span>DISEÑO POR VECTOR INSIDE</span>
      </div>
      <p className="legal-note">Prototipo para revisión. El contenido no constituye asesoría jurídica ni garantiza resultados. No se reciben solicitudes ni documentos a través de esta demostración.</p>
    </footer>
  );
}
