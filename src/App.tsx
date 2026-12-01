import { useCallback, useState } from 'react';
import { articles } from './content';
import { useReveal } from './motion/useReveal';
import { Intro, shouldShowIntro } from './components/Intro';
import { Arrow, Eyebrow } from './components/ui';
import { Dialog } from './components/Dialog';
import { Contact } from './components/Contact';
import { Portal } from './components/Portal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProofBand } from './components/ProofBand';
import { BrandSignature } from './components/BrandSignature';
import { Perspective } from './components/Perspective';
import { Method } from './components/Method';
import { Needs } from './components/Needs';
import { Manifesto } from './components/Manifesto';
import { Experience } from './components/Experience';
import { Team } from './components/Team';
import { Legacy } from './components/Legacy';
import { Authority } from './components/Authority';
import { Follow } from './components/Follow';
import { Thinking } from './components/Thinking';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';

type Modal = { kind: 'contact' | 'portal' | 'legal' | 'article' | 'profile'; index?: number; title?: string } | null;

export default function App() {
  const [introInitial] = useState(shouldShowIntro);
  const [introOn, setIntroOn] = useState(introInitial);
  const endIntro = useCallback(() => setIntroOn(false), []);

  useReveal();
  const [modal, setModal] = useState<Modal>(null);
  const [contactNeed, setContactNeed] = useState('');

  const contact = (value = '') => {
    setContactNeed(value);
    setModal({ kind: 'contact' });
  };
  const close = () => setModal(null);

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      {introOn && <Intro onDone={endIntro} />}
      <Header onContact={contact} onPortal={() => setModal({ kind: 'portal' })} />
      <main id="contenido">
        <Hero onContact={contact} introDelay={introInitial ? 1300 : 150} />
        <ProofBand />
        <BrandSignature />
        <Perspective />
        <Method />
        <Needs onContact={(v) => contact(v)} />
        <Manifesto />
        <Experience />
        <Team onProfile={(i) => setModal({ kind: 'profile', index: i })} />
        <Legacy />
        <Authority />
        <Follow onPortal={() => setModal({ kind: 'portal' })} />
        <Thinking onArticle={(i) => setModal({ kind: 'article', index: i })} />
        <FinalCta onContact={contact} />
      </main>
      <Footer onContact={contact} onPortal={() => setModal({ kind: 'portal' })} onLegal={(title) => setModal({ kind: 'legal', title })} />
      <button className="mobile-contact button gold" onClick={() => contact()}>Analicemos su caso <Arrow /></button>
      {modal && (
        <Dialog onClose={close} title={modal.kind === 'contact' ? 'Analicemos su caso.' : modal.kind === 'portal' ? 'Su asunto, con perspectiva.' : modal.kind === 'article' ? articles[modal.index!].title : modal.kind === 'profile' ? 'El criterio tiene rostro.' : modal.title!}>
          {modal.kind === 'contact' ? (
            <Contact initial={contactNeed} />
          ) : modal.kind === 'portal' ? (
            <Portal />
          ) : modal.kind === 'article' ? (
            <>
              <Eyebrow>BORRADOR EDITORIAL · AUTOR Y FECHA POR CONFIRMAR</Eyebrow>
              <p className="lead">{articles[modal.index!].lead}</p>
              {articles[modal.index!].body.map(p => <p key={p}>{p}</p>)}
              <button className="text-link ink" onClick={() => contact()}>Conversemos <Arrow /></button>
            </>
          ) : modal.kind === 'profile' ? (
            <div className="profile">
              <img src={`/images/team-${[3, 0, 2][modal.index!]}.webp`} alt="Integrante del equipo BJG, identidad por confirmar" />
              <h3>[Nombre por confirmar]</h3>
              <p>[Especialidad, cargo y semblanza aprobada]</p>
              <p className="notice">Fotografía real del Drive de BJG. Pendientes de incorporar: nombre, formación verificable, cédula profesional, trayectoria y autorización de publicación. No se han asignado credenciales a la persona retratada.</p>
            </div>
          ) : (
            <>
              <p className="notice">Documento pendiente de revisión y aprobación jurídica. Este texto explica únicamente el funcionamiento del prototipo.</p>
              {modal.title === 'Aviso de privacidad' ? (
                <>
                  <p>Este prototipo no envía ni almacena información del formulario. No utiliza analítica, cookies de seguimiento ni servicios de captación.</p>
                  <p>[Incorporar responsable del tratamiento, domicilio, finalidades, mecanismos de derechos y aviso integral autorizado antes de activar cualquier captación.]</p>
                </>
              ) : modal.title === 'Términos de uso' ? (
                <>
                  <p>La navegación, las solicitudes y el seguimiento son demostraciones locales. El formulario no agenda consultas ni transmite información.</p>
                  <p>[Incorporar términos aprobados y condiciones de contratación de la firma antes de publicar.]</p>
                </>
              ) : (
                <>
                  <p>El contenido es informativo y conceptual. No constituye asesoría jurídica, oferta de representación ni garantía de resultados. Una relación profesional requiere valoración y acuerdo con la firma.</p>
                  <p>[Validar denominación legal, identificación profesional, jurisdicción y texto definitivo con BJG.]</p>
                </>
              )}
            </>
          )}
        </Dialog>
      )}
    </>
  );
}
